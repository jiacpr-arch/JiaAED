-- ═══════════════════════════════════════════════════════
-- Jia AED — add lang to aed_leads (language of the page the visitor submitted from: 'th' | 'en')
-- Additive + backward compatible. Run BEFORE deploying the API change (the lead routes still
-- store the lead without it if the column is missing, but the language is then lost).
-- ═══════════════════════════════════════════════════════

ALTER TABLE aed_leads ADD COLUMN IF NOT EXISTS lang TEXT DEFAULT 'th';
