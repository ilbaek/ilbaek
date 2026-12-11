import type { Tool } from "@/lib/types";

const BASE_OUTPUT_RULE = `Return ONLY valid JSON matching the exact schema: { riskScore (integer 0-100), hiddenSubtext (exactly 2 concise sentences decoding what the sender actually wants and what leverage they are testing), topTrap (1 crisp sentence naming the #1 psychological trap), allTraps (array of exactly 3 objects with { name, detail }), replyDiplomatic (warm, high-status send-ready email/message), replyFirm (zero-guilt, clear-boundary send-ready email/message), replyCounterOffer (strategic counter-offer anchoring price, scope, or timeline) }. Write in natural, incisive English. No filler, no moralizing, no markdown outside JSON.`;

export const EN_TOOLS: readonly Tool[] = [
  {
    code: "ILB-001-01",
    hubCode: "ILB-001",
    slug: "decode-client-email",
    locale: "en",
    alternateSlug: "client-email-decoder",
    hasTranslation: true,
    category: "Client & Agency",
    title: "Decode Client Email",
    metaTitle: "Decode Client Email Subtext & Reply Generator (ILB-001-01)",
    metaDescription:
      "Uncover hidden leverage, polite pressure, and scope tests inside vague client emails. Get a free risk score and subtext reading, plus 3 send-ready strategic replies.",
    heroHeadline: "Decode what your client actually means before you reply.",
    heroSubheadline:
      "Paste a polite-but-tense client email to expose hidden leverage plays, urgency traps, and unspoken expectations—then respond without conceding your margin.",
    problemSolved:
      "Decodes vague or passively pressuring client emails and drafts boundary-preserving responses that protect fee, timeline, and authority.",
    priceUsd: 9,
    sampleInput: `Hi Alex,\n\nThanks for sending over the milestone deck. The team took a quick look and while we love the general direction, we were honestly expecting something a bit closer to launch-ready given the budget we approved. We have our board call Thursday morning, so if you could polish the remaining landing pages and add the mobile variants by tomorrow afternoon, that would really help us justify bringing you on for Q3 as well.\n\nBest,\nJordan`,
    systemPrompt: `You are an elite negotiation psychologist and agency principal specializing in decoding high-stakes client emails. Identify veiled dissatisfaction, future-work bait ("Q3"), artificial deadlines, and guilt framing. Produce replies that preserve the relationship while refusing unpaid work and anchoring commercial terms. ${BASE_OUTPUT_RULE}`,
    answerFirstSummary:
      "Polite client emails frequently mask scope expansion, artificial urgency, or future-work bait behind collaborative phrasing. Decoding the underlying leverage test before replying lets you acknowledge their deadline without volunteering unbilled labor or apologizing for your contract.",
    beforeAfterTable: [
      {
        label: "Future-work bait",
        amateur:
          "Totally understand! I'll stay up tonight to knock out the mobile pages so we're in great shape for Q3.",
        shield:
          "I'd love to support Q3 as well. Mobile variants sit outside the current milestone, so I can either deliver the contracted deck by Wednesday or run a $1,200 rush add-on for Thursday.",
      },
      {
        label: "Vague disappointment",
        amateur:
          "So sorry it missed the mark! Let me know everything you want changed and I'll redo it right away.",
        shield:
          "Glad the core direction lands. Send the specific deck slides that need revision against our brief by 2 PM and I'll turn that round around before Thursday.",
      },
      {
        label: "Artificial urgency",
        amateur:
          "I'll cancel my other work tomorrow to squeeze this in before your board call.",
        shield:
          "For Thursday's board call, the cleanest move is finalizing the core narrative slides first and scheduling the secondary pages for Monday.",
      },
    ],
    faqs: [
      {
        question: "How does ILB-001-01 detect hidden subtext in a client email?",
        answer:
          "It evaluates linguistic pressure markers—such as conditional praise, moving goalposts, implied future retainers, and unilateral deadlines—and maps each phrase to the commercial concession the sender is fishing for.",
      },
      {
        question: "Will the generated replies sound robotic or confrontational?",
        answer:
          "No. You receive three distinct registers—diplomatic, firm, and counter-offer—written in calm, peer-level business English so you hold your boundary without sounding defensive.",
      },
      {
        question: "What do I get for free versus the $9 one-time unlock?",
        answer:
          "The free decode gives you the 0–100 manipulation risk score, a 2-sentence subtext translation, and the #1 trap in the email. The $9 one-time unlock reveals all three psychological tactics and three send-ready replies.",
      },
      {
        question: "Is the client email I paste stored or used to train models?",
        answer:
          "No. Messages are processed solely to generate your analysis and are not published or added to a public dataset. You can also replace real names and company details before pasting.",
      },
    ],
  },
  {
    code: "ILB-001-02",
    hubCode: "ILB-001",
    slug: "scope-creep-response",
    locale: "en",
    alternateSlug: "extra-work-refusal",
    hasTranslation: true,
    category: "Client & Agency",
    title: "Scope Creep Response",
    metaTitle: "Scope Creep Response Generator — Say No Without Losing the Client (ILB-001-02)",
    metaDescription:
      "Turn casual 'quick favor' client requests into clean change orders. Decode scope creep framing and get 3 calm, profitable replies.",
    heroHeadline: "Turn 'just one quick tweak' into a clean change order.",
    heroSubheadline:
      "Analyze how a client minimizes extra work as a small favor, then respond with calm pricing authority that protects your hours and keeps the project moving.",
    problemSolved:
      "Detects scope-minimization tactics in client requests and generates change-order responses that convert unpaid favors into billed work.",
    priceUsd: 9,
    sampleInput: `Hey! Quick favor while you're already inside the Figma file—could we also whip up 4 LinkedIn ad variations and a dark-mode version of the pricing table? Shouldn't take more than an hour since the components are already there, and we're trying to keep spend flat this month. Thanks so much!`,
    systemPrompt: `You are a commercial operations advisor for independent studios and consultants. Analyze scope-creep messages for effort-minimization ("quick favor", "shouldn't take more than an hour"), budget guilt, and unpriced deliverables. Draft responses that validate the idea while cleanly pricing or deferring the extra work. ${BASE_OUTPUT_RULE}`,
    answerFirstSummary:
      "Scope creep succeeds when clients shrink a multi-hour deliverable into a 'quick favor' and force you to choose between feeling petty or working for free. The strongest reply separates enthusiasm for the idea from the original agreement and offers an immediate paid option.",
    beforeAfterTable: [
      {
        label: "Effort minimization",
        amateur:
          "It actually takes longer than an hour, so I don't think I can fit it in unless we talk about budget.",
        shield:
          "Happy to build both. Because ad variations and dark mode sit outside Phase 1, I can add them as a $650 mini-sprint or queue them for next month's budget.",
      },
      {
        label: "Flat-spend framing",
        amateur:
          "I know budgets are tight right now, so I'll just do the dark mode table for free this once.",
        shield:
          "Understood on keeping this month flat. Let's lock the contracted light-mode table now and park the dark mode and ads for the first week of next month.",
      },
      {
        label: "Bundled extra ask",
        amateur:
          "Wait, wasn't our contract only for the landing page? Let me check the SOW.",
        shield:
          "We're right on track for the contracted landing page. If you'd like to swap one unstarted section for the dark-mode table to keep spend identical, say the word.",
      },
    ],
    faqs: [
      {
        question: "Why shouldn't I explain how many hours the extra task actually takes?",
        answer:
          "Debating hours invites the client to micromanage your speed. Anchoring to contracted deliverables and fixed add-on pricing keeps the conversation focused on value and scope.",
      },
      {
        question: "What if this is a high-value retainer client I don't want to annoy?",
        answer:
          "Use the Diplomatic script or the swap option in the Counter-Offer reply—it honors their monthly budget while making trade-offs explicit so your margin never silently erodes.",
      },
      {
        question: "Does this work for software, design, marketing, and agency retainers?",
        answer:
          "Yes. The analyzer adapts to the exact deliverables, tools, and timeline mentioned in your pasted Slack, email, or WhatsApp message.",
      },
      {
        question: "Can I preview the free analysis before deciding on the $9 unlock?",
        answer:
          "Yes. Every decode immediately shows the manipulation risk meter, the 2-sentence subtext summary, and the primary scope trap for free.",
      },
    ],
  },
  {
    code: "ILB-001-03",
    hubCode: "ILB-001",
    slug: "salary-negotiation-reply",
    locale: "en",
    alternateSlug: "salary-negotiation-reply",
    hasTranslation: true,
    category: "Career & Compensation",
    title: "Salary Negotiation Reply",
    metaTitle: "Salary Negotiation Email Decoder & Counter-Offer Shield (ILB-001-03)",
    metaDescription:
      "Decode recruiter lowball offers, exploding deadlines, and 'band cap' excuses. Generate calm, data-backed salary counter-offer replies.",
    heroHeadline: "Decode the recruiter's offer email before you accept too early.",
    heroSubheadline:
      "Spot exploding deadlines, artificial band ceilings, and vague equity promises—and reply with a composed counter-offer that lifts total compensation.",
    problemSolved:
      "Exposes recruiter anchoring and urgency tactics in job offers and drafts high-leverage salary counter-offer replies.",
    priceUsd: 9,
    sampleInput: `Hi Sam,\n\nWe're thrilled to extend an offer for Senior Product Manager at $138,000 base plus standard equity. This is actually right at the top of our internal band for the level, and the hiring committee needs a signed decision by 5 PM tomorrow so we can finalize headcount before quarter-end. Let me know once you've reviewed—we're excited to have you!`,
    systemPrompt: `You are an executive compensation strategist and former VP of Talent. Decode job offer emails for exploding deadlines, fabricated band ceilings, vague equity claims, and urgency pressure. Craft replies that buy time, probe total compensation levers (base, sign-on, level, review cycle), and counter without alienating the hiring team. ${BASE_OUTPUT_RULE}`,
    answerFirstSummary:
      "Recruiter offer emails routinely pair flattery with a 24-hour deadline and a 'top of band' claim to close you before you benchmark alternatives. A composed counter-offer acknowledges excitement for the role while trading speed for concrete movement on base, sign-on bonus, or equity.",
    beforeAfterTable: [
      {
        label: "'Top of band' claim",
        amateur:
          "Oh, if that's the top of the band I guess $138k works, though I was hoping for $155k.",
        shield:
          "I'm genuinely excited about the team. Given the scope we discussed, I'm targeting $155K base—if base is strictly capped, can we bridge the gap with a $15K sign-on bonus and refreshed equity?",
      },
      {
        label: "24-hour exploding deadline",
        amateur:
          "That's really fast, can I maybe have a few extra days? Sorry for the delay.",
        shield:
          "I want to give this the thought a multi-year commitment deserves. If we can align on the compensation details by Thursday, I'm ready to sign immediately on Friday.",
      },
      {
        label: "'Standard equity' phrasing",
        amateur:
          "Sounds great, what does the equity usually end up being worth?",
        shield:
          "To evaluate the full package cleanly, could you share the exact share count, current preferred price, total diluted shares, and vesting schedule?",
      },
    ],
    faqs: [
      {
        question: "Will negotiating a salary offer cause the company to rescind it?",
        answer:
          "Respectful, evidence-anchored negotiation almost never causes a rescission—especially when you affirm genuine enthusiasm for the role and frame your ask around scope and market value.",
      },
      {
        question: "What if the recruiter really cannot move the base salary?",
        answer:
          "The Counter-Offer script automatically introduces secondary levers—sign-on bonus, equity grant, title leveling, or a written 6-month compensation review—so you still capture upside.",
      },
      {
        question: "Does ILB-001-03 work for internal promotion and raise emails too?",
        answer:
          "Yes. Paste a manager's promotion memo or HR comp review email and the analysis adapts to internal politics, retention risk, and review-cycle anchoring.",
      },
      {
        question: "Is there any recurring subscription?",
        answer:
          "No. ILB-001 is a $9 one-time unlock with zero recurring fees.",
      },
    ],
  },
  {
    code: "ILB-001-04",
    hubCode: "ILB-001",
    slug: "late-payment-reminder",
    locale: "en",
    alternateSlug: "unpaid-invoice-reply",
    hasTranslation: true,
    category: "Billing & Collections",
    title: "Late Payment Reminder",
    metaTitle: "Late Payment & Unpaid Invoice Reply Shield (ILB-001-04)",
    metaDescription:
      "Decode client stall tactics on overdue invoices and draft firm, legally clean payment reminders that get your invoice wired fast.",
    heroHeadline: "Stop chasing overdue invoices with apologetic follow-ups.",
    heroSubheadline:
      "Paste the client's stalling excuse to expose AP deflection and delay games—then send a crisp payment demand that gets moved to the top of the wire queue.",
    problemSolved:
      "Diagnoses stall tactics in overdue-invoice replies and generates escalatable collection messages that secure prompt payment.",
    priceUsd: 9,
    sampleInput: `Hi—sorry for the radio silence! Things have been crazy with our rebrand and our finance person was out last week. We definitely haven't forgotten about Invoice #1042 ($4,800). We're waiting on a big customer payment to clear and should be able to get you squared away sometime in the next couple of weeks. Appreciate your patience!`,
    systemPrompt: `You are a B2B commercial collections specialist and contract advisor. Analyze late-payment excuses for third-party deflection ("finance person out"), conditional payment traps ("waiting on our customer"), and open-ended timelines ("next couple of weeks"). Generate responses that lock a specific payment date, remove your risk as their bank, and state clean consequences. ${BASE_OUTPUT_RULE}`,
    answerFirstSummary:
      "Overdue clients rely on vague timelines and cash-flow sympathy to turn your unpaid invoice into an interest-free loan. Replacing 'just checking in' with a dated payment commitment—or a clear work pause and late-fee trigger—moves you to the front of their payables queue.",
    beforeAfterTable: [
      {
        label: "'Waiting on our client' excuse",
        amateur:
          "No worries at all, I know cash flow is tough! Just let me know when it comes through.",
        shield:
          "I appreciate the update, though my invoice isn't contingent on third-party receivables. Please confirm the exact ACH date for Invoice #1042 by 3 PM tomorrow.",
      },
      {
        label: "Vague 'next couple weeks'",
        amateur:
          "Okay, I'll circle back in two weeks if I haven't seen anything.",
        shield:
          "Invoice #1042 is now 21 days past Net 15. To keep the account current without late fees, please remit $4,800 by Friday or wire 50% tomorrow with the balance scheduled for the 15th.",
      },
      {
        label: "Ongoing work while unpaid",
        amateur:
          "I'll keep working on Phase 2 in the meantime while finance sorts it out.",
        shield:
          "Per our agreement, Phase 2 work and asset delivery are paused until Invoice #1042 clears. Once the wire confirmation arrives, we'll resume immediately.",
      },
    ],
    faqs: [
      {
        question: "How firm should I be if I still want to work with the client later?",
        answer:
          "Start with the Diplomatic script: it stays polite and helpful while eliminating open-ended timelines by requiring a specific settlement date and remittance confirmation.",
      },
      {
        question: "Can I propose a split payment if they claim cash-flow trouble?",
        answer:
          "Yes. The Counter-Offer script structures a partial immediate wire plus a binding date for the remainder so you verify intent with cash today rather than promises.",
      },
      {
        question: "Should I mention pausing work or late fees?",
        answer:
          "Yes, when stated neutrally as standard policy rather than an emotional threat. The Firm script frames work pauses and contractual late fees as automatic administrative steps.",
      },
      {
        question: "Does this constitute formal legal advice?",
        answer:
          "No. ILB-001 provides strategic commercial communication drafts. For formal legal demands or liens, consult a qualified attorney in your jurisdiction.",
      },
    ],
  },
  {
    code: "ILB-001-05",
    hubCode: "ILB-001",
    slug: "landlord-dispute-letter",
    locale: "en",
    alternateSlug: "landlord-dispute-letter",
    hasTranslation: false,
    category: "Housing & Disputes",
    title: "Landlord Dispute Letter",
    metaTitle: "Landlord Dispute & Security Deposit Reply Decoder (ILB-001-05)",
    metaDescription:
      "Expose unlawful security deposit deductions, inflated repair bills, and lease intimidation. Draft calm, paper-trail-ready tenant responses.",
    heroHeadline: "Push back on unfair landlord deductions with a clean paper trail.",
    heroSubheadline:
      "Decode vague 'wear and tear' charges, surprise fees, or repair delays—and reply in measured, documentation-first language that signals you know your rights.",
    problemSolved:
      "Identifies improper fee framing and intimidation in landlord notices and drafts documentation-backed tenant dispute letters.",
    priceUsd: 9,
    sampleInput: `Hi Taylor,\n\nWe completed the move-out walkthrough and are withholding $1,450 from your $2,000 security deposit for full apartment repainting, deep carpet cleaning, and general wear around the kitchen cabinets. As a courtesy we'll mail the remaining $550 next month once our vendor invoices settle. Please note the lease gives us discretion on restoration costs.`,
    systemPrompt: `You are a housing negotiation specialist focused on clear, calm tenant communication (not giving formal legal representation). Identify classic landlord leverage traps: billing normal wear-and-tear, withholding itemized receipts, citing vague 'discretion', and delaying statutory return timelines. Draft composed, paper-trail-ready replies demanding itemization and fair settlement. ${BASE_OUTPUT_RULE}`,
    answerFirstSummary:
      "Many landlord deduction letters rely on vague restoration charges and a 'courtesy' refund to make tenants accept steep, unitemized withholdings without pushback. A calm, dated response requesting itemized vendor invoices and distinguishing ordinary wear-and-tear immediately shifts leverage back to you.",
    beforeAfterTable: [
      {
        label: "Normal wear billed as damage",
        amateur:
          "This is ridiculous, the paint was already scuffed when I moved in! I'm going to sue you.",
        shield:
          "Routine repainting and standard cabinet wear constitute ordinary wear and tear rather than tenant damage. Please provide move-in/move-out comparison photos and itemized receipts for any actual damage.",
      },
      {
        label: "'As a courtesy' partial refund",
        amateur:
          "Fine, just send the $550 soon because I really need the money for my new place.",
        shield:
          "I am not waiving the disputed $1,450 balance. Please release the undisputed portion immediately and provide an itemized accounting for the remainder within 5 business days.",
      },
      {
        label: "Vague 'lease discretion' claim",
        amateur:
          "I didn't see that in my lease, can you show me where it says you can keep my deposit?",
        shield:
          "Lease discretion does not override itemized documentation requirements or statutory return timelines. Please confirm the full itemization and refund schedule in writing by Friday.",
      },
    ],
    faqs: [
      {
        question: "Why is calm, boring language more effective than angry threats?",
        answer:
          "Landlords and property managers recognize composed, itemized correspondence as the exact paper trail that holds up in small-claims court—making fast settlement far more attractive.",
      },
      {
        question: "Does this cover repair delays and sudden rent increases too?",
        answer:
          "Yes. Paste any landlord email regarding deposits, habitability repairs, early termination, or lease renewals and the analysis adapts to that dispute.",
      },
      {
        question: "Does ILB-001-05 cite specific state statutes automatically?",
        answer:
          "It focuses on universal documentation leverage—itemized invoices, photo timestamps, and written deadlines—so you can pair it cleanly with your local tenant-rights ordinance.",
      },
      {
        question: "Is this a substitute for a tenant lawyer?",
        answer:
          "No. Use it to structure persuasive written correspondence, and consult a local housing attorney or legal aid clinic if the dispute escalates to court.",
      },
    ],
  },
  {
    code: "ILB-001-06",
    hubCode: "ILB-001",
    slug: "polite-refund-refusal",
    locale: "en",
    alternateSlug: "refund-defense-reply",
    hasTranslation: true,
    category: "Customer & Commerce",
    title: "Polite Refund Refusal",
    metaTitle: "Polite Refund Refusal & Chargeback Defense Reply (ILB-001-06)",
    metaDescription:
      "Decode aggressive refund demands, veiled review threats, and buyer's remorse. Draft calm, policy-backed replies that protect revenue and prevent chargebacks.",
    heroHeadline: "Decline an unfair refund without triggering a chargeback war.",
    heroSubheadline:
      "Paste an angry or manipulative refund request to separate legitimate product gaps from policy abuse—and reply with calm empathy that holds your policy.",
    problemSolved:
      "Analyzes manipulation and review threats in refund requests and drafts policy-grounded refusal or credit-alternative replies.",
    priceUsd: 9,
    sampleInput: `Hi,\n\nI downloaded all the templates and finished the 6-week workshop last month, and honestly I just don't have time to implement any of it right now. I'd like a full $490 refund back to my card today. If you can't help me out, I'll have to leave an honest review on Trustpilot and ask my credit card company to step in.`,
    systemPrompt: `You are a SaaS and digital-commerce retention director skilled in refund policy defense and chargeback de-escalation. Identify post-consumption buyer's remorse, review extortion, and chargeback threats. Write replies that stay warm, document full product delivery cleanly for dispute records, and decline cash refunds while offering smart non-cash goodwill when appropriate. ${BASE_OUTPUT_RULE}`,
    answerFirstSummary:
      "Manipulative refund requests often pair full consumption of a digital product with a veiled review or chargeback threat to pressure founders into instant capitulation. A composed reply that documents delivery, affirms your published policy, and offers a bounded goodwill alternative protects both your revenue and your dispute record.",
    beforeAfterTable: [
      {
        label: "Chargeback & review threat",
        amateur:
          "You already downloaded everything! Threatening a chargeback is fraud and we will fight you.",
        shield:
          "I'm sorry timing hasn't cooperated on implementation. Because the full workshop and downloadable library were accessed and our 14-day window closed on Oct 12, we can't issue a refund, though I'm happy to extend your coaching Q&A access by 60 days.",
      },
      {
        label: "Emotional pressure",
        amateur:
          "Ugh, fine, I'll refund you this time just so we don't have a bad review.",
        shield:
          "We stand behind the program and want you to get value when your schedule opens up. While completed digital downloads are non-refundable under our terms, I can transfer your seat to next quarter's live cohort at no charge.",
      },
      {
        label: "Policy ambiguity",
        amateur:
          "Our policy says no refunds after 14 days, sorry about that.",
        shield:
          "Per the checkout terms agreed to at purchase, refunds apply within 14 days when less than 20% of the material has been downloaded. Your account shows 100% completion, so cash refunds aren't eligible—here are two ways we can still help you implement.",
      },
    ],
    faqs: [
      {
        question: "Why should I document usage details calmly inside the refusal email?",
        answer:
          "If the buyer still files a credit card dispute, Stripe and card networks review your written reply alongside access logs. Calm, factual documentation dramatically improves chargeback win rates.",
      },
      {
        question: "When should I use the Counter-Offer reply instead of a flat refusal?",
        answer:
          "Use the Counter-Offer when a zero-cost goodwill move—like account credit, a cohort transfer, or a quick onboarding call—gives the customer an honorable off-ramp without losing cash.",
      },
      {
        question: "Does this work for physical goods, agencies, and SaaS subscriptions?",
        answer:
          "Yes. Paste the customer's ticket or email and ILB-001 tailors the policy framing to digital downloads, SaaS renewals, coaching, or custom orders.",
      },
      {
        question: "How fast does the analysis run?",
        answer:
          "Most decodes return in 3 to 6 seconds, showing your free risk score and top trap immediately.",
      },
    ],
  },
  {
    code: "ILB-001-07",
    hubCode: "ILB-001",
    slug: "passive-aggressive-coworker",
    locale: "en",
    alternateSlug: "passive-aggressive-coworker",
    hasTranslation: false,
    category: "Workplace Dynamics",
    title: "Passive-Aggressive Coworker",
    metaTitle: "Passive-Aggressive Coworker Email Decoder & Reply Shield (ILB-001-07)",
    metaDescription:
      "Decode 'per my last email' digs, stealth CC ambushes, and subtle blame-shifting at work. Reply with high-status professionalism that looks spotless to leadership.",
    heroHeadline: "Neutralize a passive-aggressive CC ambush without taking the bait.",
    heroSubheadline:
      "Expose subtle blame-shifting, weaponized politeness, and audience theater in workplace threads—and reply so clearly that every executive on CC respects your composure.",
    problemSolved:
      "Decodes stealth blame-shifting and CC politics in coworker emails and crafts high-status, deflection-proof workplace replies.",
    priceUsd: 9,
    sampleInput: `Hi Maya (looping in Sarah for visibility),\n\nJust circling back since we still haven't seen the Q2 analytics sign-off we flagged last Tuesday. Totally understand if things slipped through the cracks on your end—happy to jump in and cover it myself if your plate is too full, we just really can't afford another bottleneck before leadership review.\n\nThanks!`,
    systemPrompt: `You are an organizational psychologist and executive communications coach. Analyze workplace emails for performative CC escalation, faux-helpful undermining ("happy to cover it myself"), false fault framing ("slipped through the cracks"), and audience signaling. Write crisp, ego-free replies that establish verifiable facts and reclaim status in front of leadership. ${BASE_OUTPUT_RULE}`,
    answerFirstSummary:
      "Passive-aggressive workplace emails rarely target you directly—they perform competence for the manager added on CC while subtly framing you as a bottleneck. The winning response ignores the emotional barb, states the verifiable timeline in two lines, and cleanly re-anchors next steps.",
    beforeAfterTable: [
      {
        label: "Stealth CC blame-shift",
        amateur:
          "I didn't drop the ball—you never sent me the final tracking schema so I couldn't sign off!",
        shield:
          "Thanks for looping Sarah in. Sign-off has been queued since Wednesday pending the final tracking schema from Engineering; once that lands, we'll publish within 4 hours.",
      },
      {
        label: "Faux-helpful takeover",
        amateur:
          "No need to take over my work, I have it completely under control.",
        shield:
          "Appreciate the offer—analytics sign-off stays with my team. The only open dependency is the schema freeze, so let's close that by 2 PM today.",
      },
      {
        label: "'Slipped through the cracks' dig",
        amateur:
          "Sorry for the wait, I've been swamped with two other launches.",
        shield:
          "Nothing slipped—our agreed milestone is 24 hours after data freeze. Keeping leadership review on track for Thursday as planned.",
      },
    ],
    faqs: [
      {
        question: "Should I reply-all when a coworker adds my boss to CC?",
        answer:
          "Yes—if an accusation was made publicly on CC, a brief, factual reply-all ensures leadership sees the reality without you appearing petty or defensive.",
      },
      {
        question: "Why does defending myself emotionally backfire in corporate threads?",
        answer:
          "Executives skim tone before facts. Defensive paragraphs look like guilt; two calm sentences with timestamps and clear ownership signal senior composure.",
      },
      {
        question: "Can I use this for Slack and Teams messages too?",
        answer:
          "Yes. Paste Slack threads, Teams messages, or Jira/Linear comments and the tool adjusts length and tone to fit chat or email.",
      },
      {
        question: "What if I want to escalate privately afterward?",
        answer:
          "The Counter-Offer reply sets up a structured, neutral alignment check-in so recurring undermining gets documented cleanly.",
      },
    ],
  },
  {
    code: "ILB-001-08",
    hubCode: "ILB-001",
    slug: "freelance-rate-increase",
    locale: "en",
    alternateSlug: "freelance-rate-increase",
    hasTranslation: false,
    category: "Pricing & Growth",
    title: "Freelance Rate Increase",
    metaTitle: "Freelance Rate Increase Pushback Decoder & Reply (ILB-001-08)",
    metaDescription:
      "Handle client pushback on your freelance rate increase without backing down. Decode loyalty guilt and budget anchors, then hold your new rate.",
    heroHeadline: "Hold your new freelance rate when a legacy client pushes back.",
    heroSubheadline:
      "Decode 'loyalty discount' guilt trips and budget-freeze claims when raising your prices—and respond with options that protect your hourly yield.",
    problemSolved:
      "Decodes client pushback to freelance price increases and drafts rate-holding responses with smart scope-tier alternatives.",
    priceUsd: 9,
    sampleInput: `Hey Chris,\n\nSaw your note about moving from $95/hr to $125/hr starting next month. Honestly that's a pretty big jump for us—we've been with you since you first went solo and have sent you steady work every month. Our Q2 budget is already locked, so could we keep our existing rate for the rest of the year?`,
    systemPrompt: `You are a pricing strategist for independent consultants and senior freelancers. Analyze client pushback to rate increases for loyalty guilt ("been with you since the start"), budget-lock anchors, and steady-work leverage. Draft responses that honor the relationship while holding the new rate or trading price for reduced scope or prepaid commitment. ${BASE_OUTPUT_RULE}`,
    answerFirstSummary:
      "When you raise freelance rates, legacy clients frequently appeal to loyalty and 'locked budgets' to keep buying your current senior skill at your starter price. Holding your new rate while offering a bounded grace period or trimmed monthly scope lets you keep the client without subsidizing their margin.",
    beforeAfterTable: [
      {
        label: "Loyalty guilt trip",
        amateur:
          "You're right, you've been great to me—let's just split the difference at $105 for this year.",
        shield:
          "I genuinely value our two years together, which is why I'm giving 30 days' notice and locking your legacy rate through May before moving to $125/hr on June 1.",
      },
      {
        label: "'Budget is locked' anchor",
        amateur:
          "I understand budgets are tight, I can hold off until next year if needed.",
        shield:
          "To keep your monthly spend completely flat within your locked Q2 budget, we can move to $125/hr and focus strictly on high-impact sprint deliverables at 16 hours/month.",
      },
      {
        label: "Demanding a year-long freeze",
        amateur:
          "Okay, I guess we can revisit in January.",
        shield:
          "I can't freeze 2024 pricing through year-end, though if you'd like to prepay a 3-month block at 20 hours/month, I can offer a preferred partner rate of $115/hr for that term.",
      },
    ],
    faqs: [
      {
        question: "Should I apologize or explain my rising personal expenses when raising rates?",
        answer:
          "Never anchor rates to personal rent or inflation. Anchor to the outcomes, speed, and market demand your work now commands.",
      },
      {
        question: "What if the client leaves over the rate increase?",
        answer:
          "If a client refuses a 25–30% increase to market value, keeping them blocks capacity for full-rate clients. The Counter-Offer script gives them an honorable scope-adjusted path first.",
      },
      {
        question: "Can I use this for monthly retainers and project fees, not just hourly rates?",
        answer:
          "Yes. Paste any pushback on retainers, day rates, or project renewals and ILB-001 adapts the commercial structure automatically.",
      },
      {
        question: "How does the 3-reply system help here?",
        answer:
          "You get a warm transitional reply, a firm rate-lock reply, and a strategic counter-offer trading a slight discount for prepaid commitment or narrower scope.",
      },
    ],
  },
  {
    code: "ILB-001-09",
    hubCode: "ILB-001",
    slug: "brand-sponsorship-counter",
    locale: "en",
    alternateSlug: "brand-sponsorship-counter",
    hasTranslation: false,
    category: "Creator & Media",
    title: "Brand Sponsorship Counter",
    metaTitle: "Brand Deal & Sponsorship Lowball Counter-Offer Shield (ILB-001-09)",
    metaDescription:
      "Decode creator brand deal lowballs, sneaky perpetual usage rights, and 'gifted + affiliate' traps. Counter with agency-grade sponsorship terms.",
    heroHeadline: "Spot hidden usage-rights grabs in brand sponsorship offers.",
    heroSubheadline:
      "Paste a brand or agency outreach email to uncover underpriced deliverables, perpetual ad whitelisting, and exclusivity traps—then counter like a seasoned talent manager.",
    problemSolved:
      "Uncovers hidden usage rights, exclusivity traps, and lowball anchoring in brand deal emails and drafts professional creator counter-offers.",
    priceUsd: 9,
    sampleInput: `Hi! We love your channel and want to partner for our Spring launch. We're offering $800 plus $300 in free product for 1 dedicated YouTube integration (60–90s), 2 Instagram Reels, and 3 Stories, along with perpetual paid-ad usage rights and 90-day category exclusivity. If this campaign performs well, we have a huge Q3 budget for long-term ambassadors!`,
    systemPrompt: `You are a top creator talent manager who negotiates 6-figure brand sponsorships. Decode brand outreach emails for hidden perpetual usage rights, unpriced exclusivity, product-as-cash sleight of hand, and "Q3 ambassador" bait. Craft creator replies that unbundle base fee, paid-media usage licensing, and exclusivity cleanly. ${BASE_OUTPUT_RULE}`,
    answerFirstSummary:
      "Lowball brand sponsorship emails routinely hide thousands of dollars of paid-ad usage rights and category exclusivity inside a modest flat fee sweetened with free product. Unbundling organic deliverables from paid licensing and exclusivity turns an $800 trap into a properly priced multi-tier quote.",
    beforeAfterTable: [
      {
        label: "Perpetual usage rights grab",
        amateur:
          "Thanks for reaching out! $800 is a bit low for me, could you do $1,200 for everything?",
        shield:
          "Excited about the Spring launch. My organic package (1 YouTube integration + 1 Reel) is $2,800; paid-media usage is licensed separately at 30% per 30-day window rather than in perpetuity.",
      },
      {
        label: "Unpriced 90-day exclusivity",
        amateur:
          "Sure, I can do exclusivity as long as we bump the fee a little.",
        shield:
          "90-day category exclusivity locks out three months of competing sponsors, so that's billed as a $1,200 add-on—or we can drop exclusivity to keep your budget lean.",
      },
      {
        label: "Free product + Q3 bait",
        amateur:
          "I'd love to be a Q3 ambassador! Let's do a test rate of $900 this time.",
        shield:
          "Product gifting is great for testing fit, while production fees cover audience reach and creative. Happy to structure a Q3 multi-month bundle discount once we lock a fair paid pilot.",
      },
    ],
    faqs: [
      {
        question: "Why are perpetual usage rights the most expensive trap in creator deals?",
        answer:
          "Perpetual paid usage lets a brand run your face and voice in paid ads forever without paying you again—and prevents competitors from hiring you.",
      },
      {
        question: "What if I'm a smaller creator worried about scaring the brand away?",
        answer:
          "Brands expect counter-offers. The Counter-Offer script includes a budget-friendly option (dropping exclusivity or reducing deliverables) so you stay easy to work with while protecting your rates.",
      },
      {
        question: "Does this work for newsletters, podcasts, TikTok, and YouTube?",
        answer:
          "Yes. ILB-001 reads the exact channels, CPM/deliverables, and licensing clauses in the email you paste.",
      },
      {
        question: "Can I test it on a sample brand pitch first?",
        answer:
          "Yes—click 'Try Realistic Sample' above to see the free risk score, subtext breakdown, and #1 trap right away.",
      },
    ],
  },
  {
    code: "ILB-001-10",
    hubCode: "ILB-001",
    slug: "vendor-contract-pushback",
    locale: "en",
    alternateSlug: "vendor-contract-pushback",
    hasTranslation: false,
    category: "B2B & Procurement",
    title: "Vendor Contract Pushback",
    metaTitle: "Vendor Contract & SaaS Renewal Pushback Shield (ILB-001-10)",
    metaDescription:
      "Decode aggressive SaaS auto-renewal notices, enterprise price hikes, and artificial quarter-end discounts. Negotiate cleaner B2B vendor terms.",
    heroHeadline: "Push back on rigid SaaS renewals and surprise vendor price hikes.",
    heroSubheadline:
      "Decode account-executive urgency, auto-renewal lock-ins, and 'standard paper' stonewalling—then counter with procurement-grade terms that cut cost and risk.",
    problemSolved:
      "Exposes SaaS and B2B vendor renewal traps and drafts procurement-level counter-offers on price caps, seat minimums, and opt-out clauses.",
    priceUsd: 9,
    sampleInput: `Hi Team,\n\nYour annual platform subscription auto-renews in 18 days, and per our updated 2026 pricing schedule your renewal will adjust from $24,000 to $31,200 (+30%) for the same 25 seats. Because our 30-day cancellation window passed on the 1st, we'll need your updated PO by Friday—though if you sign a 2-year lock today I can ask my VP to cap the increase at 20%.`,
    systemPrompt: `You are a seasoned B2B procurement negotiator and SaaS buying advisor. Analyze vendor renewal emails for auto-renewal ambush clauses, manufactured price hikes, multi-year lock-in traps, and quarter-end AE urgency. Draft crisp buyer replies that challenge the notice window, strip the hike, and demand fair renewal caps. ${BASE_OUTPUT_RULE}`,
    answerFirstSummary:
      "SaaS renewal emails often weaponize missed 30-day notice windows alongside a steep price increase to push buyers into multi-year lock-ins. Challenging a unilateral price change outside original terms and signaling a competitive switch forces account executives to reopen real pricing concessions.",
    beforeAfterTable: [
      {
        label: "Missed notice window + 30% hike",
        amateur:
          "Oh no, we missed the deadline—I guess we have to take the 2-year deal at 20% more.",
        shield:
          "Auto-renewal applies only to unchanged material terms, not a unilateral 30% uplift. Please treat this email as formal notice of non-renewal at $31.2K while we discuss a flat renewal.",
      },
      {
        label: "Multi-year lock-in bait",
        amateur:
          "Can you ask your VP if we can do 10% instead on the 2-year contract?",
        shield:
          "We won't sign a multi-year lock on an inflated baseline. If you hold our current $24K rate with a 5% contractual renewal cap, we can execute a 12-month renewal this week.",
      },
      {
        label: "Unused seat minimums",
        amateur:
          "We only use 18 of our 25 seats, is there any way to lower it?",
        shield:
          "Our active seat count is 18. Send over a 20-seat renewal at our existing per-seat rate and a 30-day renewal reminder requirement, and I'll route the PO tomorrow.",
      },
    ],
    faqs: [
      {
        question: "Do SaaS account executives really have room to drop a 30% renewal hike?",
        answer:
          "Almost always. Net-dollar retention targets make losing an existing logo far more painful for a vendor than approving a flat renewal or modest 5% cap.",
      },
      {
        question: "Can I use this for enterprise redlines like indemnity or payment terms?",
        answer:
          "Yes. Paste any vendor email refusing redlines ('we only sign standard paper') and ILB-001 surfaces the commercial leverage points.",
      },
      {
        question: "When should I mention evaluating competitors?",
        answer:
          "Calmly and credibly—never as an empty tantrum. The Counter-Offer script pairs a concrete alternative with a fast-signature incentive if they meet your number.",
      },
      {
        question: "Is my vendor contract text kept private?",
        answer:
          "Yes. You can redact company names and dollar figures if you prefer, and messages are never published.",
      },
    ],
  },
  {
    code: "ILB-001-11",
    hubCode: "ILB-001",
    slug: "airbnb-guest-dispute",
    locale: "en",
    alternateSlug: "airbnb-guest-dispute",
    hasTranslation: false,
    category: "Hospitality & Platforms",
    title: "Airbnb Guest Dispute",
    metaTitle: "Airbnb Guest Dispute & Review Extortion Reply Shield (ILB-001-11)",
    metaDescription:
      "Decode Airbnb guest refund fishing, review extortion, and post-stay complaints. Write platform-safe replies that protect Superhost status and payouts.",
    heroHeadline: "Handle Airbnb guest extortion without risking a retaliatory review.",
    heroSubheadline:
      "Paste a tense guest message to spot platform-policy extortion, minor-issue inflation, and refund fishing—then reply in calm, Resolution-Center-ready language.",
    problemSolved:
      "Detects review extortion and refund fishing in short-term rental guest messages and crafts policy-compliant host responses.",
    priceUsd: 9,
    sampleInput: `Hi host,\n\nWe just checked out after our 4-night stay. The place was mostly fine, except the street outside was a bit noisy Friday night and one bedroom blind had a small bend. Given how much we paid, we think a 50% refund ($420) is only fair. I haven't written our review yet and would really hate to leave 2 stars if we can't work something out today.`,
    systemPrompt: `You are a veteran short-term rental operations director fluent in Airbnb/Vrbo Resolution Center standards and review-extortion policies. Analyze guest messages for review coercion, post-checkout ambush (never reporting issues during stay), and disproportionate refund demands. Write calm, hospitable, on-platform responses that document everything cleanly for Support. ${BASE_OUTPUT_RULE}`,
    answerFirstSummary:
      "Guests angling for free stays frequently wait until after checkout to raise minor annoyances and tie a steep refund demand to an unwritten star review. Staying warmly factual inside the platform thread documents review extortion for Support while shutting down disproportionate payouts.",
    beforeAfterTable: [
      {
        label: "Veiled 2-star review threat",
        amateur:
          "That's blackmail! I'm reporting you to Airbnb right now for threatening my rating!",
        shield:
          "Thanks for sharing feedback on the blind—our maintenance team is replacing it today. Because no concerns were raised during the stay and our listing notes the central neighborhood, we're unable to offer a 50% refund.",
      },
      {
        label: "Post-checkout ambush",
        amateur:
          "Why didn't you message me Friday night if it was noisy? I can't do anything now.",
        shield:
          "We checked in Saturday morning to ensure everything was comfortable and would have gladly brought white-noise machines right away. Since the home was fully enjoyed for all four nights, the stay charge stands as booked.",
      },
      {
        label: "Disproportionate 50% demand",
        amateur:
          "Fine, I'll send you $200 just please don't tank my Superhost score.",
        shield:
          "We want you to feel heard regarding the bent blind. While a 50% refund isn't warranted, I'm glad to offer a $40 courtesy credit through the Resolution Center as a goodwill gesture.",
      },
    ],
    faqs: [
      {
        question: "Why should I never accuse the guest of extortion in the chat?",
        answer:
          "Calling a guest a scammer escalates hostility and looks unprofessional to Airbnb Support. Keeping your message calm lets the guest's own words trigger Airbnb's Extortion Policy review.",
      },
      {
        question: "Should I always keep the conversation inside the Airbnb app?",
        answer:
          "Yes—never move dispute negotiations to SMS or WhatsApp. Support can only protect your payout and remove retaliatory reviews using on-platform message records.",
      },
      {
        question: "Does this also work for damage-claim pushback or Vrbo/Booking.com?",
        answer:
          "Yes. Paste guest pushback on damage invoices, unauthorized extra guests, or late checkouts across any hosting platform.",
      },
      {
        question: "How much does unlocking all three scripts cost?",
        answer:
          "A flat $9 one-time unlock—no monthly subscription or per-property fees.",
      },
    ],
  },
  {
    code: "ILB-001-12",
    hubCode: "ILB-001",
    slug: "toxic-boss-email-decoder",
    locale: "en",
    alternateSlug: "toxic-boss-email-decoder",
    hasTranslation: false,
    category: "Workplace Dynamics",
    title: "Toxic Boss Email Decoder",
    metaTitle: "Toxic Boss Email Decoder & Boundary Reply Shield (ILB-001-12)",
    metaDescription:
      "Decode gaslighting, weekend boundary violations, and stealth PIP language in emails from a difficult manager. Protect your sanity and paper trail.",
    heroHeadline: "Read between the lines of a toxic manager's email—before reacting.",
    heroSubheadline:
      "Spot gaslighting, moving goalposts, weekend guilt trips, and early PIP paper-trailing—then respond with calm precision that protects your reputation and HR record.",
    problemSolved:
      "Decodes gaslighting, burnout pressure, and stealth documentation in difficult manager emails and drafts career-safe written responses.",
    priceUsd: 9,
    sampleInput: `Hey,\n\nI noticed you went offline at 6:15 yesterday even though the client deck wasn't finalized. I shouldn't have to remind a senior team member about ownership, especially when everyone else is stepping up this quarter. Let's make sure the revised version is in my inbox by Sunday at noon—we can also chat Monday about whether you're still aligned with the pace here.`,
    systemPrompt: `You are an executive career strategist and workplace-dynamics analyst. Analyze difficult manager emails for burnout guilt, vague "ownership" shaming, stealth PIP/performance paper-trailing, and moving expectations. Produce calm, politically astute responses that protect the employee's paper trail, clarify priorities in writing, and avoid emotional traps. ${BASE_OUTPUT_RULE}`,
    answerFirstSummary:
      "Toxic manager emails often blend vague 'ownership' criticism with sudden weekend demands to trigger panic and establish a one-sided performance record. Responding calmly with documented facts and explicit priority trade-offs neutralizes the emotional hook while building a clean written record of your own.",
    beforeAfterTable: [
      {
        label: "Weekend guilt + 'ownership' jab",
        amateur:
          "I worked 55 hours this week and didn't even know you wanted the deck before Monday! That's completely unfair.",
        shield:
          "Thanks for flagging the timing. Per Thursday's standup, the client deck was scheduled for Monday noon review after Marketing's numbers arrived at 5:45 PM. I'll send the finalized deck Monday by 9 AM so you have it well before the client call.",
      },
      {
        label: "Stealth PIP warning ('aligned with pace')",
        amateur:
          "Are you saying my job is at risk? I'm totally committed here, I'll work all weekend to prove it.",
        shield:
          "I'm fully committed to hitting Q2 targets and glad to align Monday. To make that conversation productive, I'll bring a summary of our active deliverables and timeline dependencies so we can confirm top priorities.",
      },
      {
        label: "Moving goalposts",
        amateur:
          "Sorry about going offline at 6:15, I'll stay on later from now on.",
        shield:
          "Going forward, if a same-day turnaround is needed after 6 PM, please flag it by 3 PM so I can reprioritize afternoon work accordingly.",
      },
    ],
    faqs: [
      {
        question: "How can I tell if a manager's email is starting a formal PIP paper trail?",
        answer:
          "Watch for unusually formal phrasing like 'expectations for a senior level', 'aligned with the pace', or sudden written recaps of minor issues. ILB-001 flags these markers immediately.",
      },
      {
        question: "Why shouldn't I apologize just to keep the peace?",
        answer:
          "Over-apologizing in writing creates an admission of fault that can later be cited in performance reviews. Neutral, fact-based alignment keeps the record balanced.",
      },
      {
        question: "What if I actually need to comply this weekend to protect my job while interviewing?",
        answer:
          "The Diplomatic script lets you protect your runway gracefully without conceding the false narrative about your work ethic.",
      },
      {
        question: "Is my pasted workplace email kept confidential?",
        answer:
          "Yes. Feel free to swap names and project titles before pasting; we never share or publish user inputs.",
      },
    ],
  },
  {
    code: "ILB-001-13",
    hubCode: "ILB-001",
    slug: "saas-churn-save-reply",
    locale: "en",
    alternateSlug: "saas-churn-save-reply",
    hasTranslation: false,
    category: "SaaS & Retention",
    title: "SaaS Churn Save Reply",
    metaTitle: "SaaS Cancellation & Churn Save Reply Generator (ILB-001-13)",
    metaDescription:
      "Decode B2B SaaS cancellation emails to separate true churn from discount fishing or onboarding gaps. Draft high-converting save replies.",
    heroHeadline: "Decode why a SaaS customer is really canceling—before discounting.",
    heroSubheadline:
      "Paste a cancellation or downgrade email to distinguish real product friction from budget negotiation—and send a save reply that protects ARPU and wins renewals.",
    problemSolved:
      "Diagnoses whether a SaaS cancellation email signals discount fishing, champion turnover, or under-adoption and generates targeted save replies.",
    priceUsd: 9,
    sampleInput: `Hi team,\n\nPlease cancel our Business Plan ($799/mo) effective at the end of this billing cycle. Leadership is trimming software spend across the board and we honestly only use about half the seats right now. A competitor also offered us a migration deal at $399/mo, so it's hard to justify staying at our current tier.`,
    systemPrompt: `You are a Head of Customer Success and B2B SaaS retention strategist. Analyze cancellation emails for discount fishing, competitor-anchor bluffs, seat bloat vs. true value loss, and internal champion friction. Craft save replies that diagnose real ROI, preserve list pricing where possible, and structure clean downgrade, pause, or annual-lock alternatives. ${BASE_OUTPUT_RULE}`,
    answerFirstSummary:
      "Many B2B SaaS cancellation emails citing 'budget cuts' and a cheaper competitor are actually invitations to restructure seats or unlock an executive-friendly save offer. Jumping straight to a 50% panic discount destroys margin, whereas pairing usage value with a right-sized tier or pause saves the account cleanly.",
    beforeAfterTable: [
      {
        label: "Competitor price anchor ($399/mo)",
        amateur:
          "Wait—don't leave! We can match $399/mo for the next year if you stay!",
        shield:
          "Switching workflows carries real migration overhead, especially with 14 active automations running on your workspace. Rather than cutting value, we can right-size you to our 10-seat Growth tier at $499/mo and keep every workflow intact.",
      },
      {
        label: "'Only use half the seats'",
        amateur:
          "Sorry to see you go! I've processed your cancellation effective the 30th.",
        shield:
          "Paying for unused seats never feels good. Let's trim the 12 inactive seats today so you only pay for your active team—cutting your bill by 35% with zero migration work.",
      },
      {
        label: "Leadership spend freeze",
        amateur:
          "Let us know if budget opens back up next quarter!",
        shield:
          "If Q2 cash flow is the blocker, we can put the workspace on a 60-day $99/mo archive pause (preserving all history and integrations) or lock a 20% discount on a right-sized annual plan.",
      },
    ],
    faqs: [
      {
        question: "When should I let a canceling SaaS customer go gracefully?",
        answer:
          "When their core use case genuinely disappeared. The Diplomatic script keeps the door open with zero friction and gathers clean churn intelligence for win-back later.",
      },
      {
        question: "Why is right-sizing seats better than slapping a 50% coupon on the current plan?",
        answer:
          "Right-sizing preserves your per-seat pricing integrity and leaves natural expansion revenue when the customer's team grows again.",
      },
      {
        question: "Does this work for founder-led PLG SaaS as well as enterprise CSMs?",
        answer:
          "Yes. The tone stays human, concise, and founder-credible—never canned macro boilerplate.",
      },
      {
        question: "What comes in the free decode?",
        answer:
          "You immediately see the negotiation/bluff risk score, what the customer is actually signaling, and the single biggest mistake to avoid in your reply.",
      },
    ],
  },
  {
    code: "ILB-001-14",
    hubCode: "ILB-001",
    slug: "wedding-vendor-negotiation",
    locale: "en",
    alternateSlug: "wedding-vendor-negotiation",
    hasTranslation: false,
    category: "Events & Personal",
    title: "Wedding Vendor Negotiation",
    metaTitle: "Wedding Vendor Quote & Hidden Fee Negotiation Shield (ILB-001-14)",
    metaDescription:
      "Decode wedding venue and vendor quotes packed with surprise service fees, forced minimums, and artificial scarcity. Negotiate respectfully and save thousands.",
    heroHeadline: "Negotiate wedding vendor quotes without awkward tension.",
    heroSubheadline:
      "Paste a venue, photographer, or caterer email to uncover stacked service fees, artificial date urgency, and inflexible bundle padding—then counter warmly and effectively.",
    problemSolved:
      "Identifies hidden fees, artificial scarcity, and bundle padding in wedding vendor emails and drafts graceful money-saving counter-offers.",
    priceUsd: 9,
    sampleInput: `Hi lovely couple!\n\nSo excited about your October 18 date! Just a heads-up, another couple is touring for that exact weekend tomorrow, so we'd need your non-refundable $4,500 deposit by tonight to hold it. Our minimum package is $14,000 plus a 24% administrative service charge (note: this does not include gratuity for staff) and a mandatory $1,800 lighting add-on. Let me know ASAP so you don't lose your dream date!`,
    systemPrompt: `You are an experienced event producer and hospitality contract negotiator. Analyze wedding vendor emails for artificial scarcity ("another couple touring tomorrow"), stacked hidden fees ("24% admin charge not including gratuity"), mandatory padding, and non-refundable pressure. Craft warm, high-status replies that keep the vendor excited to work with the couple while stripping junk fees or improving terms. ${BASE_OUTPUT_RULE}`,
    answerFirstSummary:
      "Wedding vendor emails routinely combine emotional scarcity ('another couple is touring tomorrow') with stacked administrative fees and non-refundable deposit pressure to prevent comparison shopping. Asking calm, itemized questions and trading flexibility for waived add-ons often saves 10–25% without souring the relationship.",
    beforeAfterTable: [
      {
        label: "'Another couple touring tomorrow'",
        amateur:
          "Oh no, we don't want to lose October 18! Send the invoice and we'll wire the $4,500 tonight.",
        shield:
          "We love the venue and want to move quickly once the numbers are crystal clear. Could you send a 48-hour courtesy hold and the full itemized contract including taxes and fees so we can sign with confidence?",
      },
      {
        label: "24% admin fee + separate gratuity",
        amateur:
          "Wait, 24% is really steep—can you drop the service fee?",
        shield:
          "Our total all-in venue target is $15,500 including service charges and taxes. If we keep the base package, can we cap the admin fee at 18% or roll the lighting package into the minimum?",
      },
      {
        label: "Mandatory $1,800 add-on",
        amateur:
          "We don't even want fancy lighting, why do we have to pay for it?",
        shield:
          "We're planning a minimalist candlelit look and won't need the full lighting rig. If that add-on is waived—or swapped for an extra bar hour—we're ready to place our deposit this week.",
      },
    ],
    faqs: [
      {
        question: "Will negotiating make a wedding vendor treat us poorly on our wedding day?",
        answer:
          "Not when done respectfully before signing. Vendors prefer clear, decisive couples who negotiate trade-offs professionally over couples who resent surprise fees later.",
      },
      {
        question: "What fees are actually negotiable with venues and caterers?",
        answer:
          "Mandatory add-ons, corkage/cake-cutting fees, overtime rates, payment schedules, and minimum-spend inclusions are frequently far more flexible than the headline package rate.",
      },
      {
        question: "Does this work for photographers, florists, and planners too?",
        answer:
          "Yes. Paste any vendor quote, contract email, or unexpected price-increase notice and ILB-001 tailors the strategy.",
      },
      {
        question: "Is it really just $9 one-time?",
        answer:
          "Yes—one $9 unlock on a $15,000 vendor quote can easily save hundreds or thousands of dollars.",
      },
    ],
  },
  {
    code: "ILB-001-15",
    hubCode: "ILB-001",
    slug: "consulting-proposal-follow-up",
    locale: "en",
    alternateSlug: "consulting-proposal-follow-up",
    hasTranslation: false,
    category: "Sales & Consulting",
    title: "Consulting Proposal Follow-Up",
    metaTitle: "Consulting Proposal Stall Decoder & Follow-Up Shield (ILB-001-15)",
    metaDescription:
      "Decode 'we need to think about it' and 'send over a few more ideas' consulting stalls. Follow up with authority and close without sounding needy.",
    heroHeadline: "Close a stalled consulting proposal without sounding needy.",
    heroSubheadline:
      "Paste a prospect's 'checking internally' or 'can you send a quick roadmap first?' reply to expose free-consulting extraction and stalled champions—then follow up with executive authority.",
    problemSolved:
      "Decodes buyer stalls and free-brainstorming requests after a consulting proposal and crafts high-status closing follow-ups.",
    priceUsd: 9,
    sampleInput: `Hi Devon,\n\nThanks again for the detailed proposal ($18,500). Our leadership team really liked your thinking, we're just juggling a few internal priorities right now and haven't had a chance to align on budget. In the meantime, could you share a slightly more detailed 90-day rollout plan and KPI benchmarks so I can build a stronger case with our CFO?`,
    systemPrompt: `You are a B2B consulting partner and enterprise deal strategist. Analyze prospect proposal responses for free-consulting extraction ("send a detailed 90-day rollout plan"), weak internal champion deflection ("build a case with our CFO"), and polite ghosting. Write high-status follow-ups that protect your IP, engage the real decision-maker, or offer a paid diagnostic. ${BASE_OUTPUT_RULE}`,
    answerFirstSummary:
      "After receiving a consulting proposal, prospects frequently ask for a 'more detailed rollout plan' to extract free strategy or mask the fact that your contact lacks CFO buy-in. Protecting your unpaid IP while offering a 15-minute joint CFO call—or a small paid diagnostic sprint—separates real buyers from tire-kickers.",
    beforeAfterTable: [
      {
        label: "Free 90-day roadmap ask",
        amateur:
          "Of course! I'll put together a 5-page rollout plan and KPI sheet over the weekend and email it Monday.",
        shield:
          "The 90-day rollout architecture is actually Week 1 of our engagement. The fastest way to equip your CFO is a 15-minute call with the three of us—or we can run a standalone $2,500 10-day Diagnostic that credits in full toward the main project.",
      },
      {
        label: "'Juggling internal priorities' stall",
        amateur:
          "Totally understand, just wanted to bump this to the top of your inbox whenever you're ready!",
        shield:
          "Makes sense—timing matters. I hold two client slots for next month and lock my calendar on Thursday; should I keep a slot penciled in for you, or revisit in Q3?",
      },
      {
        label: "Hidden budget objection",
        amateur:
          "If $18,500 is too high, let me know what your budget is and I can cut the price.",
        shield:
          "If the CFO's focus is near-term ROI, we can start with Phase 1 only ($8,500) to prove the first two KPI wins inside 30 days before expanding.",
      },
    ],
    faqs: [
      {
        question: "Why is sending a detailed free roadmap after a proposal so risky?",
        answer:
          "Once a prospect hands your detailed 90-day plan to an internal junior or a cheaper freelancer, you've eliminated the very reason they needed to hire you.",
      },
      {
        question: "What if the champion genuinely wants to buy but struggles to sell the CFO?",
        answer:
          "Use the Diplomatic script: offer a concise 3-bullet executive ROI summary paired with a 15-minute joint call with the CFO so you control the value narrative directly.",
      },
      {
        question: "Does this work for agency pitches, B2B sales, and fractional executives?",
        answer:
          "Yes. It applies to any high-ticket advisory, agency, or B2B service deal where prospects stall after seeing pricing.",
      },
      {
        question: "Can I try the free decode on a real prospect email right now?",
        answer:
          "Yes—paste the email above (up to 4,000 characters) to get an instant free risk score, subtext diagnosis, and top deal trap.",
      },
    ],
  },
];
