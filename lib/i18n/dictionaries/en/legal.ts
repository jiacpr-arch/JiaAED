import type { legal as Th } from "../th/legal";

export const legal: typeof Th = {
  privacy: {
    meta: {
      title: "Privacy Policy",
      description: "The privacy policy of JiaAED (Jia Raksa): the data we collect, why we use it, our use of cookies, and your rights under the Personal Data Protection Act (PDPA).",
    },
    badge: "⚖️ PDPA",
    title: "Privacy Policy",
    updated: "5 November 2026",
    subtitle: "Jia Raksa (JiaAED) · last updated {date}",
    notice: "This English version is provided for convenience. In case of any discrepancy, the Thai version prevails.",
    thaiOriginal: "Read the Thai version",
    intro: "Jia Raksa (\"JiaAED\", \"we\") takes the protection of your personal data seriously in accordance with the Personal Data Protection Act B.E. 2562 (2019) (PDPA). This policy explains what data we collect, how we use it, and what rights you have.",
    s1: {
      title: "1. Data we collect",
      items: [
        {
          label: "Data you give us",
          text: "your name, telephone number, email, organisation name and details of your needs, when you fill in a quotation or call-back request form, or chat with us through our LINE OA and the website chat (we keep chat messages so that we can reply and follow up).",
        },
        {
          label: "Data in forms you have not submitted",
          text: "only after you have accepted cookies. If you enter a telephone number in a form and leave the page without submitting it, we may save the name and number you entered so that our team can contact you about your enquiry.",
        },
        {
          label: "Website usage data",
          text: "the pages you visit, where your visit came from (for example Google/Facebook ads) and advertising click identifiers (gclid/fbclid). IP addresses are converted into a code (hash) before being stored.",
        },
        {
          label: "Cookies and tracking technologies",
          text: "used only when you press \"Accept all\" on the cookie banner (see section 4).",
        },
      ],
    },
    s2: {
      title: "2. Purposes of use",
      items: [
        "To contact you, prepare quotations and provide after-sales service as you request",
        "To improve our website, products and services",
        "To measure and improve advertising (only when you consent to marketing cookies)",
        "To comply with applicable laws, for example issuing tax invoices",
      ],
    },
    s3: {
      title: "3. Disclosure to third parties",
      lead: "We do not sell your personal data, but we use the following service providers to operate:",
      items: [
        "Supabase and Vercel — data storage and website hosting infrastructure",
        "LINE — chat and notification channel",
        "Anthropic (Claude) — processes chat messages on the website and LINE so that the AI assistant can answer questions",
        "Resend — sends emails confirming receipt of your data and notifying our team",
        "FlowAccount — prepares quotations and accounting documents",
        "Google (Analytics / Ads) — analyses usage and measures advertising, including reporting form submissions together with hashed (encrypted) email/telephone number (Enhanced Conversions)*",
        "Meta (Facebook/Instagram Pixel & Conversions API) — measures advertising by sending contact-click and form-submission events from the browser and the server (together with IP address, browser information and hashed email/telephone number)*",
        "OpenAI Pixel — measures visits, LINE/telephone clicks and successfully submitted requests. Our event code does not attach form details; however, the Pixel's automatic advanced matching may detect supported contact details, format and hash them in the browser before sending them to OpenAI to match advertising results, without sending raw contact details through this matching system.*",
        "PostHog — analyses website usage behaviour*",
      ],
      note: "* Operates only when you accept cookies.",
      para: "If you accept cookies before submitting a form, we keep your Google Analytics and Meta cookie identifiers with your request so that we can later report the progress of the request (for example, quotation sent or contract made) and its value to Google Analytics and Meta from the server side, sending only hashed email/telephone number. This data is used to measure advertising and will be deleted in line with the retention period for measurement data.",
    },
    s4: {
      title: "4. Cookies",
      text: "When you first visit the website you can choose \"Accept all\" or \"Use only what is necessary\" from the cookie banner. If you choose to use only what is necessary, the analytics systems and advertising pixels (Google, Meta, PostHog, OpenAI) will not be loaded, and we will not send your data to advertising platforms from the server side. You can change your mind or withdraw your consent at any time from the \"Cookie settings\" link at the bottom of every page. When you withdraw consent, the system deletes these tools' cookies from your browser.",
    },
    s5: {
      title: "5. Retention period",
      text: "In our systems, website usage data and marketing data (visit statistics, advertising reference data such as gclid/fbclid, and records of data sent to advertising platforms) are kept for no more than 13 months, including advertising reference data attached to your forms. Prospect (lead) data and the history of conversations on LINE or the website chat are kept for no more than 2 years, after which the system deletes them automatically. Data already received by third-party service providers under section 3 (for example Google, Meta, PostHog) is kept according to that provider's retention period. Sales data, quotations and the register of delivered units are kept throughout the warranty and service period and for the period required by accounting and tax law. You may request deletion of your data at any time under section 6.",
    },
    s6: {
      title: "6. Your rights under the PDPA",
      text: "You have the right to request access, request a copy, request correction, request deletion, request restriction of use, object to processing, and withdraw your consent at any time, by contacting us through the channels in section 7. We will act within 30 days of receiving your request.",
    },
    s7: {
      title: "7. Contacting the data controller",
      controller: "Jia Raksa (JiaAED)",
      email: "Email: {email}",
      line: "LINE OA: {id}",
    },
    closing: "We may update this policy from time to time, and will state the date of the latest update at the top of this page.",
    back: "← Back to home",
  },
};
