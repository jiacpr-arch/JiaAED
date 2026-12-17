import {afterEach,beforeEach,describe,expect,it,vi} from "vitest";
const mocks=vi.hoisted(()=>({track:vi.fn(),consent:vi.fn(),meta:vi.fn(),openai:vi.fn(),gtag:vi.fn()}));
vi.mock("./analytics-client",()=>({trackEvent:mocks.track}));
vi.mock("./consent",()=>({hasMarketingConsent:mocks.consent}));
vi.mock("./fb-tracking",()=>({fireMetaLead:mocks.meta}));
vi.mock("@/app/openai-ads",()=>({pixelLeadCreated:mocks.openai}));
import {fireLeadConversions} from "./lead-conversions-client";
describe("accepted form conversion",()=>{
  const opts={variant:"quote_page_redesign",leadId:"12345678-abcd-1234-abcd-123456789abc",eventId:"test-event"};
  beforeEach(()=>{vi.clearAllMocks();vi.stubGlobal("window",{gtag:mocks.gtag});mocks.consent.mockReturnValue(true);});
  afterEach(()=>vi.unstubAllGlobals());
  it("only fires after a new persisted UUID, and exactly one canonical GA4 lead",()=>{
    fireLeadConversions({...opts,leadId:undefined});
    expect(mocks.track).not.toHaveBeenCalled();
    fireLeadConversions(opts);
    expect(mocks.track).toHaveBeenCalledTimes(1);
    expect(mocks.gtag.mock.calls.filter(call=>call[1]==="generate_lead")).toHaveLength(1);
    expect(mocks.gtag.mock.calls.filter(call=>call[1]==="conversion")).toHaveLength(1);
    expect(mocks.openai).toHaveBeenCalledWith(opts.leadId);
    expect(mocks.meta).toHaveBeenCalledWith(opts.eventId);
  });
  it("keeps site diagnostics but sends no advertising events without consent",()=>{
    mocks.consent.mockReturnValue(false);
    fireLeadConversions(opts);
    expect(mocks.track).toHaveBeenCalledTimes(1);
    expect(mocks.gtag).not.toHaveBeenCalled();
    expect(mocks.openai).not.toHaveBeenCalled();
    expect(mocks.meta).not.toHaveBeenCalled();
  });
});
