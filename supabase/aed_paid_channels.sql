-- Multi-channel purchase delivery: only service role, with the existing revocable consent token.
create table public.aed_paid_channel_delivery (
  session_id text not null check (session_id ~ '^cs_live_[A-Za-z0-9]+$'),
  receipt uuid not null, -- existing receipts can expire independently after the attribution window
  channel text not null check (channel in ('google','meta','ga4')),
  attribution jsonb not null default '{}',
  status text not null default 'pending' check (status in ('pending','accepted','failed','no_attribution','not_configured','revoked','expired')),
  attempts integer not null default 0,
  created_at timestamptz not null default now(),
  accepted_at timestamptz,
  lease uuid,
  lease_until timestamptz,
  primary key(session_id,channel)
);
create index on public.aed_paid_channel_delivery(receipt);
create index on public.aed_paid_channel_delivery(created_at) where attribution <> '{}'::jsonb;
alter table public.aed_paid_channel_delivery enable row level security;
revoke all on public.aed_paid_channel_delivery from public,anon,authenticated;
grant select,insert,update on public.aed_paid_channel_delivery to service_role;

create function public.aed_paid_channel_revoke() returns trigger
language plpgsql security invoker set search_path='' as $$
begin
  if new.revoked then
    update public.aed_paid_channel_delivery set attribution='{}',
      status=case when status='accepted' then status else 'revoked' end,
      lease=null,lease_until=null where receipt=new.receipt;
  end if;
  return new;
end $$;
revoke all on function public.aed_paid_channel_revoke() from public,anon,authenticated;
grant execute on function public.aed_paid_channel_revoke() to service_role;
create trigger aed_paid_channel_revoke after update of revoked on public.aed_ads_receipts
for each row when (new.revoked) execute function public.aed_paid_channel_revoke();

create function public.aed_paid_channel_op(op text,payload jsonb) returns jsonb
language plpgsql security invoker set search_path='' as $$
declare
  sid text:=payload->>'session';
  chan text:=payload->>'channel';
  token uuid:=(payload->>'receipt')::uuid;
  row_data public.aed_paid_channel_delivery;
  denied boolean;
  outcome text:=payload->>'status';
begin
  if op='cleanup' then
    update public.aed_paid_channel_delivery set attribution='{}',
      status=case when status in ('pending','failed','not_configured') then 'expired' else status end,
      lease=null,lease_until=null
    where created_at<now()-interval '2 days' and (attribution<>'{}' or status in ('pending','failed','not_configured'));
    return '{}';
  end if;
  if op='bind' then
    select revoked into denied from public.aed_ads_receipts where receipt=token for update;
    if found and not denied then
      insert into public.aed_paid_channel_delivery(session_id,receipt,channel,attribution)
        values(sid,token,'google',coalesce(payload->'google','{}')), (sid,token,'meta',coalesce(payload->'meta','{}')),
        (sid,token,'ga4',coalesce(payload->'ga4','{}')) on conflict do nothing;
    end if;
    return '{}';
  end if;
  if op='claim' then
    select * into row_data from public.aed_paid_channel_delivery
      where session_id=sid and channel=chan for update;
    if not found or row_data.status in ('accepted','no_attribution','revoked','expired') then return '{"state":"skip"}'; end if;
    if row_data.created_at<now()-interval '2 days' then
      update public.aed_paid_channel_delivery set attribution='{}',status='expired',lease=null,lease_until=null where session_id=sid and channel=chan;
      return '{"state":"skip"}';
    end if;
    if not exists(select 1 from public.aed_ads_receipts where receipt=row_data.receipt and not revoked) then return '{"state":"skip"}'; end if;
    if row_data.lease_until>clock_timestamp() then return '{"state":"busy"}'; end if;
    update public.aed_paid_channel_delivery set attempts=attempts+1,lease=gen_random_uuid(),lease_until=clock_timestamp()+interval '90 seconds'
      where session_id=sid and channel=chan returning * into row_data;
    return jsonb_build_object('state','send','lease',row_data.lease,'attribution',row_data.attribution);
  end if;
  if op='allowed' then
    return to_jsonb(exists(select 1 from public.aed_paid_channel_delivery d join public.aed_ads_receipts r using(receipt)
      where d.session_id=sid and d.channel=chan and d.lease=(payload->>'lease')::uuid and d.lease_until>clock_timestamp() and not r.revoked));
  end if;
  if op='finish' and outcome in ('accepted','failed','no_attribution','not_configured') then
    update public.aed_paid_channel_delivery set status=outcome,accepted_at=case when outcome='accepted' then clock_timestamp() else accepted_at end,
      attribution=case when outcome in ('accepted','no_attribution') then '{}' else attribution end,lease=null,lease_until=null
      where session_id=sid and channel=chan and lease=(payload->>'lease')::uuid;
    return '{}';
  end if;
  raise exception 'Unknown channel delivery operation';
end $$;
revoke all on function public.aed_paid_channel_op(text,jsonb) from public,anon,authenticated;
grant execute on function public.aed_paid_channel_op(text,jsonb) to service_role;

-- No client identifiers or session identifiers returned to the report.
create function public.aed_paid_channel_summary(since_ts timestamptz) returns jsonb
language sql stable security invoker set search_path='' as $$
with paid as (
  select stripe_session_id,total_thb from public.aed_orders
  where status='paid' and stripe_session_id ~ '^cs_live_' and paid_at>=since_ts
), channel_rows as (
  select 'openai'::text channel,case when d.accepted_at is not null then 'accepted'
    when r.revoked then 'revoked' when d.attempts>0 then 'failed' else 'pending' end status,p.total_thb
  from paid p join public.aed_ads_delivery d on d.session_id=p.stripe_session_id join public.aed_ads_receipts r using(receipt)
  union all
  select d.channel,d.status,p.total_thb from paid p join public.aed_paid_channel_delivery d on d.session_id=p.stripe_session_id
), grouped as (
  select channel,status,count(*) as orders,coalesce(sum(total_thb),0) as thb from channel_rows group by channel,status
), offline as (
  select distinct on (e.lead_id) e.value_thb from public.aed_lead_events e join public.aed_leads l on l.id=e.lead_id
  where e.to_status='payment_received' and e.created_at>=since_ts and l.status<>'spam'
  order by e.lead_id,e.created_at desc,e.id desc
)
select jsonb_build_object('paid_orders',(select count(*) from paid),'paid_thb',(select coalesce(sum(total_thb),0) from paid),
  'crm_payments',(select count(*) from offline),'crm_thb',(select coalesce(sum(value_thb),0) from offline),
  'channels',coalesce((select jsonb_agg(to_jsonb(grouped)) from grouped),'[]'::jsonb));
$$;
revoke all on function public.aed_paid_channel_summary(timestamptz) from public,anon,authenticated;
grant execute on function public.aed_paid_channel_summary(timestamptz) to service_role;
