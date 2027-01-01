// Integrata website. One file: Bun serves it on Railway; `EXPORT_DIR=out bun index.ts` writes plain HTML for any host.
// Everything a visitor reads about a product lives once, in P below. Add a product = one entry.
import { readFileSync } from "node:fs";
const MAIL = "info@integratatech.ai", SITE = "https://www.integratatech.ai";
const YEAR = new Date().getFullYear();
const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const env = (k: string, d: string) => esc((Bun.env[k] || "").trim() || d);

type Product = {
  slug: string; name: string; tab: string; who: string; line: string; lead: string;
  /** Real screens in /img: <slug>-1 (main), -2, -3 (details) and -c (close-up for small spaces). */
  shots: [main: string, second: string, third: string];
  points: string[]; groups: [string, string[]][];
  /** What AI does in this product, each item checked against its code, and how people stay in control. */
  ai: [title: string, text: string][]; control: string;
  app: string; trial: string;
};

const P: Product[] = [
  {
    slug: "statutra", name: "Statutra", tab: "CS or CA firm",
    who: "For company secretary and chartered accountant firms",
    line: "Every client’s due dates, meetings and filings in one place",
    lead: "Statutra works out what each client company owes under the Companies Act, takes every filing from draft to MCA approval, and keeps the meetings, minutes and registers behind it.",
    shots: ["The compliance calendar, with the next filings for every client", "A board meeting, from agenda to signed minutes", "MGT-7 form data, filled from your own records"],
    points: ["Due dates worked out from each client’s own facts", "A second person checks every filing before it goes", "AOC-4 XBRL document generated from your data"],
    ai: [
      ["Reads company documents", "Master data, incorporation certificates, challans, past annual returns and audited financials. Your team checks the details instead of typing them."],
      ["Checks a draft form", "Upload the draft MCA form before it is filed. AI reads it, and Statutra points out where it differs from the client’s records."],
      ["Drafts minutes and resolutions", "Written from the meeting record and your notes, then checked so that resolutions stay word for word."],
      ["Finds filings in meeting papers", "AI reads board and general meeting papers and picks out the filings that follow from them."],
      ["Reads the notes to accounts", "Proposes the values for the AOC-4 XBRL document, for you to review and apply."],
      ["Answers “how do I” questions", "The help assistant answers from the Statutra manual and shows you where to look."],
    ],
    control: "A company secretary reviews every draft before it is saved. In meeting drafts, names and company numbers are replaced with codes before the text goes to the AI. You can turn AI off for your firm.",
    groups: [
      ["Calendar", ["AOC-4, MGT-7, DPT-3, MSME-1, board meetings and AGM", "Event filings such as DIR-12, and late-fee estimates", "GST, income-tax and TDS dates, if you switch them on"]],
      ["Filings", ["Prepare, review, client approval, file, MCA approval", "Whoever drafts a filing cannot approve it", "Chrome extension that fills the MCA portal from your data"]],
      ["Meetings", ["Agenda, notice, attendance, outcomes and signed minutes", "Checks on notice, quorum and the gap between meetings", "Resolutions put their own filings on the calendar"]],
      ["Registers", ["Six statutory registers built from your client records", "Print or export to Excel", "Warnings when shareholdings don’t add up"]],
      ["Rule changes", ["Updates on new rules, checked by Integrata", "See which of your clients each one affects", "Email to the firm when one is published"]],
      ["Your practice", ["Roles for partners, executives and clients", "Client approvals, document requests and billing", "Two-factor sign-in and a full audit log"]],
    ],
    app: "https://statutra.integratatech.ai", trial: "https://statutra.integratatech.ai/signup",
  },
  {
    slug: "vendorgate", name: "VendorGate", tab: "Procurement team",
    who: "For procurement, finance and master-data teams",
    line: "From supplier invite to paid invoice, verified at every step",
    lead: "Suppliers fill in their own profile and upload their documents. VendorGate checks them against government registries before your approvers see them, then passes approved suppliers to your ERP.",
    shots: ["Every supplier and where each one stands", "How long onboarding takes, and where it slows down", "One approved supplier, with risk and re-check dates"],
    points: ["Suppliers enter their own details, once", "GSTIN, PAN, bank and sanctions checked automatically", "Approved suppliers go to SAP, Dynamics or Oracle EBS"],
    ai: [
      ["Reads supplier documents", "GST certificates, PAN cards, cancelled cheques, trade licences and VAT certificates, in English and Arabic."],
      ["Spots what doesn’t match", "When a document disagrees with what the supplier typed, your reviewers see it."],
      ["Prepares the approver", "A short summary, a recommendation and the questions to ask the supplier, before anyone opens the full file."],
      ["Answers questions about suppliers", "Ask VendorGate in plain language, such as “which suppliers have a certificate expiring in 90 days?”"],
      ["Guides the supplier", "Your send-back remarks become a clear to-do list, linked to the right part of the form."],
      ["Reads contracts", "Picks out dates, notice periods, value and renewal terms, and shows where each one was found."],
    ],
    control: "Approvers always decide. In reviews, supplier guides and contracts, names and numbers are replaced with codes before the text goes to the AI. AI stays off until you turn it on for your workspace.",
    groups: [
      ["Onboarding", ["Invite, supplier self-service profile, multi-level approval", "Forms, documents and workflow you can configure", "Suppliers sign in with a one-time code, no password"]],
      ["Verification", ["India: GSTIN, PAN, bank, MCA company and Udyam", "GCC: commercial registration, VAT and IBAN", "Sanctions and politically exposed person screening"]],
      ["Contracts", ["Dates, notice periods and obligations tracked", "A nightly check for what needs a decision", "Use, dismiss or snooze each suggestion"]],
      ["Supplier records", ["Key changes go back for approval", "Document expiry tracking and re-verification", "Block and unblock with reasons"]],
      ["Orders and invoices", ["Purchase orders from Oracle EBS", "Suppliers accept orders and submit invoices", "Shared mailbox between buyer and supplier"]],
      ["Security and privacy", ["Two-factor sign-in, with PAN and bank numbers encrypted", "DPDP Act notices, consent, export and erasure", "Screens in English and Arabic"]],
    ],
    app: "https://vendorgate.integratatech.ai", trial: "https://vendorgate.integratatech.ai/signup",
  },
  {
    slug: "quayly", name: "Quayly", tab: "Freight forwarder",
    who: "For freight forwarders and C&amp;F agents",
    line: "Ask many agents, compare like for like, quote your customer",
    lead: "Send one request to all your partner agents by email. Quayly reads their replies, lines up the charges so you can compare them fairly, and turns the best one into a quotation with your margin.",
    shots: ["Agent quotes, compared charge by charge", "What each agent quoted, read from their emails", "The customer quotation, with your margin added"],
    points: ["One request goes to every agent by email", "AI reads replies in email, PDF, Excel or scans", "Customer quotation with your margin added"],
    ai: [
      ["Sorts your inbox", "Tells rate requests, agent replies and other mail apart, and turns an enquiry into a draft request."],
      ["Reads every quotation", "From email text, PDF, Excel or scans, with every charge placed under the right heading."],
      ["Advises your margin", "Learns from the quotes you won and lost, and suggests the margin with the best expected profit."],
      ["Picks and chases agents", "Ranks agents for the route, forecasts when each will reply, and knows when to send a reminder."],
      ["Warns of delays", "Spots shipments that may run late, so you can tell the customer before they ask."],
      ["Checks agents’ invoices", "Reads the invoice and compares it with what was quoted and booked, before you pay."],
    ],
    control: "You choose the agent, set the margin and send the quotation. Each reading shows how sure the AI is, so you know what to check.",
    groups: [
      ["Ask for rates", ["One RFQ to many partner agents", "Goes out from your own mailbox", "Agents just reply by email, with nothing to install"]],
      ["Compare", ["AI reads email text, PDF, Excel and scanned quotes", "Charges lined up by leg, basis and currency", "Your stored rate cards alongside"]],
      ["Quote", ["Add your margin and send a PDF quotation", "Sea and air, with customs and trucking", "Quote for your own partner agents too"]],
      ["After the quote", ["Jobs and consolidations", "Shipment tracking", "Customer portal for new requests"]],
      ["Connect", ["Purchase orders from customers on VendorGate", "Your own mailbox for sending and receiving", "API for your other systems"]],
      ["Control", ["Roles and permissions", "Two-factor sign-in", "Each company’s data kept separate"]],
    ],
    app: "https://quayly.integratatech.ai", trial: "https://quayly.integratatech.ai/?signup",
  },
  {
    slug: "smartappt", name: "SmartAppt", tab: "Apartment association",
    who: "For apartment owners’ associations and committees",
    line: "Collect dues, track every expense and keep proper books",
    lead: "Residents pay online, get receipts, pre-approve visitors and raise tickets from their phone. The committee keeps proper accounts, and everyone can see where the money goes.",
    shots: ["Bills for every flat, and who has paid", "Every expense, open to all residents", "A resident’s bills on the phone"],
    points: ["Dues paid online, with automatic receipts", "Every expense approved and visible to residents", "Balance sheet ready for the AGM"],
    ai: [
      ["Answers residents", "“How much do I owe?” or “Was my payment recorded?”, answered from the resident’s own account."],
      ["Answers the committee", "Collections, overdue flats, open tickets and ledger balances, without opening a report."],
      ["Speak or type", "Residents can ask aloud and hear the answer."],
      ["Gets small jobs ready", "Raise a ticket, pre-approve a visitor or report a UPI payment by asking. You confirm before it is saved."],
      ["Explains the terms", "What a charge means, how something works, and where to find it in the app."],
      ["Shows only what you may see", "A resident sees their own account. The committee sees what its role allows."],
    ],
    control: "The assistant takes amounts from your books and is built not to make them up. Nothing is saved until the person confirms it.",
    groups: [
      ["Dues", ["Fixed or per sq.ft maintenance charges", "Online payment through Razorpay", "Automatic receipts and late penalties"]],
      ["Expenses", ["Approval before money is spent", "Budgets and recurring expenses", "Transparency page for residents"]],
      ["Accounts", ["Double-entry books with a ledger for each flat", "Income and expenditure, and balance sheet", "Reports for the AGM"]],
      ["Community", ["Announcements and circulars", "By-laws, minutes and contracts in one place", "Maintenance tickets with status"]],
      ["Gate", ["Residents pre-approve visitors", "Quick check-in for gate staff", "Visitor log for the committee"]],
      ["Access", ["Sign in with phone number and PIN", "Roles for committee, residents and gate staff", "Each association’s data kept separate"]],
    ],
    app: "https://smartapptgold.integratatech.ai", trial: "https://smartapptgold.integratatech.ai/register",
  },
  {
    slug: "smarterp", name: "SmartERP", tab: "Trading or manufacturing",
    who: "For trading and manufacturing MSMEs",
    line: "Run your sales, stock, production, GST and accounts in one place",
    lead: "SmartERP covers sales, purchase, inventory, manufacturing and full accounting, with GST and export compliance built in. Ask it about your business in plain language, and it answers from your books.",
    shots: ["Sales, purchases, profit and cash at a glance", "GSTR-1, worked out from your invoices", "Every sales invoice in one list"],
    points: ["GSTR-1 and GSTR-3B from your own entries", "Supplier bills read into drafts by AI", "Ask about sales, stock and dues in plain language"],
    ai: [
      ["Answers about your business", "“Who owes us the most?” or “What was our profit last quarter?”, answered from your own books."],
      ["Covers the whole business", "Sales, purchases, stock, orders, cash and bank, GST, profit and the balance sheet."],
      ["Reads supplier bills", "Upload a PDF or a photo. The supplier, bill number, date and every line are filled in for you."],
      ["Compares bill and delivery", "For goods already received, the supplier’s bill is set beside what came in, so differences show."],
      ["Tells you your GST position", "Tax on sales, input credit and the net amount payable for any period, worked out from your entries."],
      ["Follows the conversation", "Ask a second question without starting again. If it had to assume something, such as the period, it says so."],
    ],
    control: "The assistant can only read your data, never change it. A bill read by AI is not posted until your team posts it. You decide which roles can use the assistant.",
    groups: [
      ["Sales", ["Orders, delivery notes, invoices and returns", "CGST, SGST and IGST split automatically", "Foreign-currency invoices"]],
      ["Purchase", ["Orders, goods receipts and bills matched together", "AI reads supplier bills into drafts", "Returns and recurring expenses"]],
      ["Stock and production", ["Stock ledger and valuation", "Transfers between branches", "Production orders with bill of materials"]],
      ["Accounts", ["Ledger, trial balance and profit and loss", "Schedule III balance sheet", "Fixed assets and depreciation"]],
      ["GST and exports", ["GSTR-1 including exports, and GSTR-3B", "LUT and bond exports", "Shipping bill and bill of entry"]],
      ["Control", ["Roles and permissions", "Branches with their own GSTIN", "Cloud or on your own servers"]],
    ],
    app: "https://erp.integratatech.ai", trial: "https://erp.integratatech.ai/register",
  },
  {
    slug: "designstudio", name: "Design Studio", tab: "Planning a house",
    who: "For plot owners, small builders and designers",
    line: "Plan your house, its structure and its cost by describing it",
    lead: "Start from your plot, then describe each change in plain words. Design Studio updates the plan, the preliminary structure and the cost estimate together, and runs every check again.",
    shots: ["A plan changed by typing what you want", "Cost estimate, updated with the plan", "Preliminary structure, for your engineer to check"],
    points: ["Change the plan in plain words", "Room sizes, clearances and doors checked", "Cost estimate in three grades"],
    ai: [
      ["Changes the plan as you describe", "Type “make the kitchen two feet wider”. The plan changes, and every check runs again."],
      ["Asks when it isn’t sure", "If a request could mean two things, it gives you the choices first."],
      ["Lays out the rooms", "Works from your plot and your list of rooms, and shows several layouts to compare."],
      ["Fixes the issues", "Works through overlaps, tight clearances and door clashes one by one, and shows each step."],
      ["Meets your brief", "Adjusts the plan until it has the rooms and sizes you asked for, as far as the plot allows."],
      ["Fits your budget", "Suggests which materials to change when the estimate goes over what you want to spend."],
    ],
    control: "Every change can be undone. Work done by the fixing agents stays a draft until you keep it, and a qualified engineer must still sign off the structure.",
    groups: [
      ["Start", ["Plot size, setbacks and north direction", "Suggested layouts that fill the plot", "Independent house or stilt plus floors"]],
      ["Edit", ["Describe a change in plain words", "Undo, redo and compare versions", "See the knock-on effect of each change"]],
      ["Check", ["Overlaps, clearances and door swings", "Your brief as a checklist", "AI help to fix what fails"]],
      ["Structure", ["Preliminary columns, beams and footings", "Concrete and steel quantities", "A starting point for your structural engineer to sign off"]],
      ["Cost", ["Bill of quantities measured from the plan", "Basic, standard and premium rates", "Budget tracking"]],
      ["Share", ["Read-only links for family and builders", "Opens inside WhatsApp", "Email-code sign-in"]],
    ],
    app: "https://design.integratatech.ai", trial: "https://design.integratatech.ai/",
  },
];

// Pixel sizes, so pages do not jump while pictures load.
const SIZES: Record<string, [number, number]> = {"cap-agents": [1202, 648], "cap-advice": [1380, 687], "cap-read": [1330, 625], "designstudio-1": [1800, 1125], "designstudio-2": [1400, 875], "designstudio-3": [1400, 875], "designstudio-c": [1095, 840], "quayly-1": [1800, 1125], "quayly-2": [1400, 875], "quayly-3": [1400, 875], "quayly-c": [1100, 844], "smartappt-1": [1800, 1125], "smartappt-2": [1400, 875], "smartappt-3": [780, 1300], "smartappt-c": [1100, 662], "smarterp-1": [1800, 1125], "smarterp-2": [1400, 875], "smarterp-3": [1400, 875], "smarterp-c": [870, 668], "statutra-1": [1800, 1125], "statutra-2": [1400, 875], "statutra-3": [1400, 875], "statutra-c": [1100, 795], "vendorgate-1": [1800, 1125], "vendorgate-2": [1400, 875], "vendorgate-3": [1400, 875], "vendorgate-c": [1100, 732]};
const TICK = `<svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
const LI = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>`;
const ticks = (xs: string[]) => `<ul class="ticks">${xs.map((x) => `<li>${TICK}<span>${x}</span></li>`).join("")}</ul>`;
const tryIt = (href: string) => `<a class="btn" href="${href}">Start a free trial</a>`;
const size = (f: string) => { const [w, h] = SIZES[f]; return `width="${w}" height="${h}"`; };
const shot = (p: Product, n: 1 | 2 | 3, eager = false) => `<figure class="shot${p.slug === "smartappt" && n === 3 ? " tall" : ""}"><picture>${n === 1 ? `<source media="(max-width:700px)" srcset="/img/${p.slug}-c.webp">` : ""}<img src="/img/${p.slug}-${n}.webp" ${size(`${p.slug}-${n}`)} alt="${p.name} screen: ${p.shots[n - 1]}"${eager ? "" : ' loading="lazy"'}></picture><figcaption>${p.shots[n - 1]}</figcaption></figure>`;
const close = (p: Product) => `<figure class="close"><img src="/img/${p.slug}-c.webp" ${size(p.slug + "-c")} alt="${p.name} screen: ${p.shots[0]}" loading="lazy"><figcaption>Real ${p.name} screen, sample data</figcaption></figure>`;

const CSS = `
:root{--navy:#1f2758;--deep:#141a3d;--red:#d42a36;--ink:#161b3a;--mute:#545b7c;--line:#dfe1ec;--sky:#dfe5fb;--ok:#13794f}
*{box-sizing:border-box;margin:0;min-width:0}html{scroll-behavior:smooth;scroll-padding-top:84px}
body{font:17px/1.6 'Plus Jakarta Sans',system-ui,sans-serif;color:var(--ink);background:#fff;overflow-x:clip;-webkit-font-smoothing:antialiased}
a{color:inherit}ul,ol,dl{list-style:none;padding:0}img,svg{display:block;max-width:100%}
h1,h2,h3{line-height:1.1;letter-spacing:-.025em;text-wrap:balance}h1{font-size:clamp(36px,5.2vw,64px);font-weight:800}h2{font-size:clamp(28px,3.4vw,42px);font-weight:800}h3{font-size:20px;letter-spacing:-.01em}
:focus-visible{outline:3px solid #7f95f5;outline-offset:3px;border-radius:6px}
.w{max-width:1180px;margin:auto;padding-inline:24px}section{padding-block:clamp(60px,8vw,104px)}
.btn{display:inline-flex;align-items:center;min-height:48px;padding:10px 24px;border-radius:8px;background:var(--red);color:#fff;font-weight:700;text-decoration:none}.btn:hover{background:#b9202c}
.link{font-weight:700;text-underline-offset:5px;text-decoration-thickness:1.5px;display:inline-flex;align-items:center;min-height:44px}
.acts{display:flex;flex-wrap:wrap;gap:12px 26px;align-items:center}
.tick{width:20px;height:20px;flex:none;fill:none;stroke:var(--ok);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.ticks{display:grid;gap:10px}.ticks li{display:flex;gap:10px}.ticks .tick{margin-top:4px}
.intro{max-width:640px;color:var(--mute);font-size:19px;margin-top:18px}
header{position:sticky;top:0;z-index:9;background:#fff;border-bottom:1px solid var(--line)}header .w{display:flex;align-items:center;gap:30px;min-height:72px}
.logo{margin-right:auto}.logo img{width:118px;height:auto}header nav{display:flex;gap:28px}header nav a{text-decoration:none;font-weight:600;padding-block:10px}header nav a:hover{text-decoration:underline;text-underline-offset:6px}header .btn{min-height:44px;padding-inline:18px;font-size:15px}
.hero{background:var(--navy);color:#fff}.hero .intro{color:#ccd3f0}.hero .tick{stroke:#8fe0bb}
.pick{display:grid;grid-template-columns:215px minmax(0,1fr);gap:clamp(24px,4vw,56px);margin-top:44px}
.tabs{display:grid;align-content:start;border-top:1px solid #46508a}.tabs button{all:unset;box-sizing:border-box;cursor:pointer;min-height:54px;display:flex;align-items:center;padding:8px 14px;border-bottom:1px solid #46508a;font-weight:600;color:#ccd3f0}.tabs button:hover{color:#fff}.tabs button:focus-visible{outline:3px solid #aebcff;outline-offset:-3px}.tabs button[aria-selected=true],.tabs button[aria-selected=true]:hover{background:#fff;color:var(--navy);font-weight:800}
.pane{display:grid;grid-template-columns:minmax(0,.78fr) minmax(0,1.22fr);gap:clamp(24px,4vw,52px);align-items:start}.pane[hidden]{display:none}.pane h3{font-weight:800;letter-spacing:-.025em;font-size:clamp(25px,2.5vw,32px)}.pane .nm{font-weight:700;margin-bottom:10px;color:#ccd3f0}.pane .ticks{margin:22px 0 26px}
.close img{width:100%;height:auto;border-radius:6px;box-shadow:10px 10px 0 #2f3974}.close figcaption{color:#ccd3f0;font-size:14px;margin-top:20px}
.sky{background:var(--sky)}
.open{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:clamp(40px,6vw,88px);align-items:center}.open .acts{margin-top:32px}
.asks h2{font-size:18px;letter-spacing:0;line-height:1.4;margin-bottom:10px;color:#ccd3f0;font-weight:600}.asks a{display:block;padding:15px 0;border-top:1px solid #46508a;text-decoration:none}.asks b{display:block;font-size:19px;line-height:1.35}.asks span{display:block;color:#ccd3f0;font-size:16px;line-height:1.45;margin-top:3px}.asks a:hover b{text-decoration:underline;text-underline-offset:5px}
.facts{background:var(--deep);color:#fff;padding-block:30px}.facts dl{display:grid;grid-template-columns:repeat(3,1fr);gap:20px 48px}.facts dt{color:#aeb7dc;font-size:15px}.facts dd{font-weight:600;line-height:1.45;margin-top:3px}
.cap{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(28px,5vw,72px);align-items:center;margin-top:clamp(52px,7vw,88px)}.cap h3,.more h3{font-size:clamp(22px,2.2vw,28px);letter-spacing:-.02em}.cap p,.more p{color:var(--mute);margin-top:12px}.cap .ticks{margin-top:18px}.seen{font-size:16px}.seen a{font-weight:700;color:var(--ink);text-underline-offset:4px}
.pic{background:var(--sky);border-radius:8px;padding:22px 0 0 22px;overflow:hidden}.pic img{width:100%;height:auto;border-radius:6px 0 0 0}
.more{display:grid;grid-template-columns:1fr 1fr;gap:40px 72px;margin-top:clamp(60px,8vw,100px)}.more>div{border-top:2px solid var(--ink);padding-top:22px}.more .ticks{margin-top:18px}
.duo{display:grid;grid-template-columns:1fr 1fr;gap:40px 72px;margin:40px 0 28px}.duo>div{border-top:2px solid var(--ink);padding-top:18px}.duo p{margin-top:8px;color:var(--mute)}
.end{background:var(--navy);color:#fff}.end .w{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:30px}.end p{color:#ccd3f0;margin-top:12px;max-width:560px}
.lead h1{max-width:820px}.lead .acts{margin:28px 0 48px}.shot img{width:100%;height:auto;border-radius:8px;border:1px solid var(--line)}.shot figcaption{font-weight:600;margin-top:14px}.hero .shot img{border:0}.hero .shot figcaption{color:#ccd3f0}.hero:has(.shot){padding-bottom:48px}.lead .acts:last-child{margin-bottom:0}
.inside{padding-top:0}.two-up{display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:40px;align-items:start}.tall img{max-width:340px;margin-inline:auto}.tall picture{display:block;background:var(--sky);border-radius:8px;padding:28px 28px 0;overflow:hidden;aspect-ratio:1400/875}.note{color:var(--mute);font-size:15px;margin-top:28px}
.who{font-weight:700;color:#ccd3f0;margin-bottom:14px}
.feats{display:grid;grid-template-columns:repeat(3,1fr);gap:44px 48px;margin-top:44px}.feats>div{border-top:2px solid var(--ink);padding-top:16px}.feats p{margin-top:10px;color:var(--mute)}.feats .seen{font-size:15px}.feats.four{grid-template-columns:1fr 1fr}.control{max-width:820px;margin-top:44px;color:var(--mute)}.control b{color:var(--ink)}.feats ul{margin-top:12px;display:grid;gap:9px;color:var(--mute);font-size:16px}
.ppl{margin-top:48px}.ppl article{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.7fr);gap:24px 64px;border-top:2px solid var(--ink);padding:28px 0 56px}.ppl h3{font-size:26px}.ppl .role{color:var(--mute);font-weight:600;margin-top:6px}.ppl .line{font-weight:700;line-height:1.4;margin:16px 0 8px}.ppl .link svg{width:20px;margin-right:8px;color:#0a66c2}.bio{display:grid;gap:16px;align-content:start}
footer{padding:52px 0 40px;font-size:15px;color:var(--mute)}footer .w{display:grid;grid-template-columns:1.5fr 2fr 1fr;gap:36px}footer a{text-decoration:none;display:inline-block;padding:5px 0}footer a:hover{text-decoration:underline}footer .two{columns:2}footer .logo img{margin-bottom:14px}.legal{grid-column:1/-1;border-top:1px solid var(--line);padding-top:20px}
.menu{position:relative}.menu summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:5px;font-weight:600;padding-block:10px}.menu summary::-webkit-details-marker{display:none}.menu summary svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.menu[open] summary svg{transform:rotate(180deg)}
.menu ul{position:absolute;top:calc(100% + 13px);left:-20px;width:390px;max-height:calc(100vh - 90px);overflow:auto;background:#fff;border:1px solid var(--line);border-top:3px solid var(--navy);box-shadow:0 14px 30px #141a3d2b;padding:6px 0}.menu li a{display:block;padding:10px 20px;line-height:1.4}.menu li b{display:block;font-weight:700}.menu li span{color:var(--mute);font-size:14.5px;font-weight:400}header .menu li a:hover{background:var(--sky);text-decoration:none}.menu a[aria-current]{box-shadow:inset 4px 0 0 var(--red)}
@media(max-width:980px){.pick{grid-template-columns:1fr}.tabs{grid-template-columns:1fr 1fr 1fr;border-left:1px solid #46508a}.tabs button{border-right:1px solid #46508a}.feats{grid-template-columns:1fr 1fr}}
@media(max-width:700px){.w{padding-inline:18px}header .w{gap:18px;min-height:64px}.logo img{width:96px}header nav{gap:16px;font-size:15px}header .btn{display:none}.menu{position:static}.menu summary{gap:2px}.menu ul{top:100%;left:0;right:0;width:auto;max-height:calc(100vh - 64px);max-height:calc(100dvh - 64px)}.tabs{grid-template-columns:1fr 1fr;font-size:15px}.pick{margin-top:30px}.open,.facts dl,.cap,.more,.duo,.pane,.two-up,.feats,.ppl article,footer .w{grid-template-columns:1fr}.close img{box-shadow:6px 6px 0 #2f3974}.tall picture{aspect-ratio:1/1.1}.intro{font-size:17px}.feats,.feats.four{gap:32px;grid-template-columns:1fr}.cap{gap:24px}.pic{padding:16px 0 0 16px}.pic img{width:140%;max-width:none}.facts dl{gap:16px}}
@media(max-width:380px){header .w{gap:10px}header nav{gap:11px;font-size:14px}.logo img{width:84px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}`;

// The Products list in the header: one entry per product in P, so a new product appears here by itself.
const menu = (path: string) => `<details class="menu"><summary>Products<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5l6 6 6-6"/></svg></summary><ul>${P.map((p) => `<li><a href="/${p.slug}"${path === "/" + p.slug ? ' aria-current="page"' : ""}><b>${p.name}</b><span>${p.who}</span></a></li>`).join("")}</ul></details>`;
const MENU_JS = `<script>{const m=document.querySelector('.menu'),s=m.firstElementChild;document.addEventListener('click',e=>{if(!m.contains(e.target)||e.target.closest('.menu a'))m.open=false});m.addEventListener('keydown',e=>{if(e.key==='Escape'&&m.open){m.open=false;s.focus()}});m.addEventListener('focusout',e=>{if(e.relatedTarget&&!m.contains(e.relatedTarget))m.open=false})}</script>`;

const shell = (path: string, title: string, desc: string, body: string, trial = "/#products") => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta property="og:url" content="${SITE}${path}">
<link rel="canonical" href="${SITE}${path}"><meta name="theme-color" content="#1f2758"><link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>${CSS}</style></head><body>
<header><div class="w"><a class="logo" href="/"><img src="/logo.png" width="355" height="96" alt="Integrata home"></a><nav aria-label="Main">${menu(path)}<a href="/company">Company</a><a href="#contact">Contact</a></nav>${tryIt(trial)}</div></header>
<main>${body}
<section class="end" id="contact"><div class="w"><div><h2>Try it on your own work</h2><p>Every product has a free trial, so you can see it working before you decide. Questions? Write to <a href="mailto:${MAIL}">${MAIL}</a>.</p></div>${tryIt(trial)}</div></section></main>
<footer><div class="w"><div class="logo"><img src="/logo.png" width="355" height="96" alt="Integrata"><p>Business software for India, Hong Kong and the GCC. Made in Chennai.</p></div><ul class="two">${P.map((p) => `<li><a href="/${p.slug}">${p.name}</a></li>`).join("")}</ul><ul><li><a href="/company">Company</a></li><li><a href="mailto:${MAIL}">${MAIL}</a></li></ul><p class="legal">© ${YEAR} Integratatech.ai Pvt Ltd. Product screens show sample data.</p></div></footer>
${MENU_JS}</body></html>`;

// Home page. `in` lists the products that prove a claim; `img` is a close-up in /img. Claim only what those products do.
type Cap = { title: string; text: string; points?: string[]; in: string[]; img?: string; alt?: string };
const AI: Cap[] = [
  {
    title: "It reads what lands in your inbox",
    text: "Quotations, certificates, bills, challans and financial statements arrive in every format. AI reads them, puts each detail where it belongs, and shows your team what to confirm.",
    points: ["Emails, PDFs, Excel sheets and scanned pages", "English and Arabic documents", "An enquiry email becomes a draft request, ready to send out"],
    in: ["quayly", "vendorgate", "smarterp", "statutra"], img: "cap-read", alt: "Freight quotes in Quayly, read by AI from agents’ emails",
  },
  {
    title: "Agents that finish a whole job",
    text: "Some work takes many steps. Give an agent the goal, and it tries changes, checks each one against the rules, and brings you the result. Nothing changes until you accept it.",
    points: ["Lays out a house to fit the plot and your brief", "Finds and fixes what breaks the rules", "Shows several options to compare"],
    in: ["designstudio"], img: "cap-agents", alt: "Design Studio agents: lay out the rooms, give me options, meet the brief, fix the issues, fit my budget",
  },
  {
    title: "Advice learned from your own history",
    text: "Your past work holds good answers. Our software learns from it and suggests the next move, with the reason behind it.",
    points: ["The margin with the best expected profit", "Which freight agents to ask, and when they will reply", "Shipments that may run late"],
    in: ["quayly"], img: "cap-advice", alt: "Quayly advises a 10% margin, with the chance of winning and the expected profit",
  },
  {
    title: "Answers in plain language",
    text: "Ask as you would ask a colleague. The assistant looks it up in your own records and answers in seconds, so nobody has to build a report.",
    points: ["Sales, dues, stock, GST and profit", "Suppliers, documents and approvals", "Flats, collections and expenses"],
    in: ["smarterp", "vendorgate", "smartappt"],
  },
  {
    title: "First drafts, ready to edit",
    text: "AI writes the first version from the facts on record. Your team corrects it and decides what goes out.",
    points: ["Board minutes and resolutions", "A summary for the approver, with questions to ask", "A clear to-do list for a supplier who must fix something"],
    in: ["statutra", "vendorgate"],
  },
];
const TRUST: [string, string][] = [
  ["Your people decide", "AI prepares the work. It does not approve a supplier, file a form or make a payment. A person takes that step."],
  ["Answers come from your records", "Our assistants look figures up in your own data and are built not to guess. In SmartERP, the assistant can only read, never change anything."],
  ["AI sees only what it needs", "In VendorGate reviews and Statutra minutes, names and numbers can be swapped for codes before any text goes to the AI."],
  ["You can switch it off", "VendorGate and Statutra let you turn AI off for your workspace. The rules and checks carry on without it."],
];
const BASE: Cap[] = [
  { title: "Rules built in", text: "Companies Act dates, GST returns and export rules are part of the software, so AI works inside them.", in: ["statutra", "smarterp"] },
  { title: "Checks against official records", text: "GSTIN, PAN, bank, company and sanctions checks run before anyone approves.", in: ["vendorgate"] },
  { title: "Approvals and history", text: "Work goes to the right people, and every change is recorded with who and when.", in: ["vendorgate", "statutra"] },
  { title: "Proper accounts", text: "Double-entry books, from ledger to balance sheet, that your auditor will recognise.", in: ["smarterp", "smartappt"] },
  { title: "Connections", text: "Works with SAP, Microsoft Dynamics, Oracle EBS, Razorpay and your own mailbox.", in: ["vendorgate", "quayly", "smartappt"] },
  { title: "Security and privacy", text: "Each customer’s data is kept separate. VendorGate and SmartERP can also run on your own servers.", in: ["vendorgate", "smarterp"] },
];
// Things people ask for, and what the product does about it.
const ASKS: [ask: string, does: string, slug: string][] = [
  ["Who owes us more than ₹1 lakh?", "SmartERP answers from your books", "smarterp"],
  ["Compare these four freight quotes", "Quayly reads the emails and lines up every charge", "quayly"],
  ["Is this supplier ready to approve?", "VendorGate sums up what to check first", "vendorgate"],
  ["Draft the minutes of this meeting", "Statutra writes them from the meeting record", "statutra"],
  ["Make the second bedroom wider", "Design Studio changes the plan and checks it", "designstudio"],
];
const FACTS: [string, string][] = [
  ["Where we work", "India, Hong Kong and the GCC"],
  ["What we know", "Company law, procurement, freight, GST and accounting"],
  ["Who is behind it", "Two founders with more than 60 years of experience between them"],
];
const seen = (c: Cap) => { const a = c.in.map((x) => `<a href="/${x}${AI.includes(c) ? "#ai" : ""}">${P.find((p) => p.slug === x)!.name}</a>`); return `<p class="seen">See it in ${a.length > 1 ? a.slice(0, -1).join(", ") + " and " + a.at(-1) : a[0]}</p>`; };
const capText = (c: Cap) => `<div><h3>${c.title}</h3><p>${c.text}</p>${c.points ? ticks(c.points) : ""}${seen(c)}</div>`;

const home = () => shell("/", "Integrata: AI that knows the rules of your work", "Integrata builds business software with AI at its centre. It reads documents, answers questions, drafts and runs whole jobs within your rules. For India, Hong Kong and the GCC.", `
<section class="hero"><div class="w open"><div><h1>AI that knows the rules of your work</h1><p class="intro">We build business software with AI at its centre. It reads your documents, answers your questions, writes first drafts and works through whole jobs, all within the rules you have to follow. Your people make the final call.</p><div class="acts"><a class="btn" href="#ai">See what our AI does</a><a class="link" href="mailto:${MAIL}">Talk to us</a></div></div>
<div class="asks"><h2>Things you can ask it to do</h2><ul>${ASKS.map(([a, d, slug]) => `<li><a href="/${slug}#ai"><b>“${a}”</b><span>${d}</span></a></li>`).join("")}</ul></div></div></section>
<section class="facts" aria-label="About Integrata"><div class="w"><dl>${FACTS.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join("")}</dl></div></section>
<section id="ai"><div class="w"><h2>What our AI does</h2><p class="intro">Five kinds of work it takes on, and the products where you can try each one.</p>${AI.filter((c) => c.img).map((c) => `<article class="cap">${capText(c)}<div class="pic"><img src="/img/${c.img}.webp" ${size(c.img!)} alt="${c.alt}" loading="lazy"></div></article>`).join("")}<div class="more">${AI.filter((c) => !c.img).map(capText).join("")}</div><p class="note">Real screens with sample data. The companies and people shown are made up.</p></div></section>
<section class="sky"><div class="w"><h2>AI you stay in charge of</h2><div class="feats four">${TRUST.map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join("")}</div></div></section>
<section><div class="w"><h2>The solid software underneath</h2><p class="intro">AI is only useful when the system around it is sound. These are the parts it stands on.</p><div class="feats">${BASE.map(capText).join("")}</div></div></section>
<section class="hero" id="products"><div class="w"><h2>Our products</h2><p class="intro">Choose what you do, and see what we take off your desk.</p>
<div class="pick"><div class="tabs" role="tablist" aria-label="What you do">${P.map((p, i) => `<button role="tab" id="t-${p.slug}" aria-controls="p-${p.slug}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${p.tab}</button>`).join("")}</div>
<div>${P.map((p, i) => `<div class="pane" role="tabpanel" id="p-${p.slug}" aria-labelledby="t-${p.slug}"${i ? " hidden" : ""}><div><p class="nm">${p.name}</p><h3>${p.line}</h3>${ticks(p.points)}<div class="acts">${tryIt(p.trial)}<a class="link" href="/${p.slug}">See ${p.name}</a></div></div>${close(p)}</div>`).join("")}</div></div></div></section>
<section><div class="w"><h2>Built by people who have done the work</h2><p class="intro">Between them, our founders have built software, run delivery teams and owned businesses in India and the Gulf.</p><div class="duo">${TEAM.map((t) => `<div><h3>${t.name}</h3><p>${t.line}</p></div>`).join("")}</div><a class="link" href="/company">Meet the founders</a></div></section>
<script>{const T=[...document.querySelectorAll('[role=tab]')],go=(t,f)=>{T.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});if(f)t.focus()};T.forEach((t,i)=>{t.onclick=()=>go(t);t.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();go(T[(i+d+T.length)%T.length],1)}}})}</script>`);

const RULES: [string, string][] = [
  ["AI drafts, your team checks", "It reads documents, answers questions and suggests changes, and shows your team what to confirm."],
  ["Every change is recorded", "Who changed what, and when, is kept in a log you can look up."],
  ["Your data stays yours", "Each customer’s data is kept separate, and sensitive details such as bank numbers are encrypted."],
  ["Fits your rules", "Forms, approval levels and due-date rules can be set to match how you work, without custom code."],
  ["Works with what you have", "We connect to systems you already run, including SAP, Microsoft Dynamics, Oracle EBS and Razorpay."],
  ["Our cloud or your servers", "VendorGate and SmartERP can also be installed on your own servers."],
];

const product = (p: Product) => shell(`/${p.slug}`, `${p.name}: ${p.line} | Integrata`, p.lead, `
<section class="hero"><div class="w lead"><p class="who">${p.name}. ${p.who}</p><h1>${p.line}</h1><p class="intro">${p.lead}</p><div class="acts">${tryIt(p.trial)}<a class="link" href="${p.app}">Sign in</a></div>${shot(p, 1, true)}</div></section>
<section class="sky" id="ai"><div class="w"><h2>What AI does in ${p.name}</h2><div class="feats">${p.ai.map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join("")}</div><p class="control"><b>You stay in charge.</b> ${p.control}</p></div></section>
<section><div class="w"><h2>Everything in ${p.name}</h2><div class="feats">${p.groups.map(([t, xs]) => `<div><h3>${t}</h3><ul>${xs.map((x) => `<li>${x}</li>`).join("")}</ul></div>`).join("")}</div></div></section>
<section class="inside"><div class="w"><h2>A closer look</h2><div class="two-up">${shot(p, 2)}${shot(p, 3)}</div><p class="note">Real screens with sample data. The companies and people shown are made up.</p></div></section>`, p.trial);

type Person = { name: string; key: string; role: string; line: string; bio: string[]; li: string };
const TEAM: Person[] = [
  {
    name: "Sambamurthy", key: "SAMBAMURTHY", role: "Co-founder", line: "Managed lending and insurance solutions, and ran technology inside a finance company",
    bio: [
      "Sambamurthy leads product strategy and design at Integrata, from the compliance and accounting rules to the code that enforces them. He brings more than 35 years of work experience, most of it in software for banks, lenders and insurers.",
      "He knows this work from both sides. As a supplier, he worked in product engineering at Polaris, headed banking delivery and the insurance practice at 3i Infotech, and was Vice President of Software Services at Raqmiyat in Dubai. As a customer, he managed innovation and business technology at Bahrain Commercial Facilities Company, and learned what it is like to live with software after the vendor has left.",
      "That is why our products put rules, approvals and records first.",
    ],
    li: "https://www.linkedin.com/in/murthy-rs-42a8415",
  },
  {
    name: "Shahul Hameed", key: "SHAHUL", role: "Director and co-founder", line: "Has run technology companies, telecom programmes and a family business",
    bio: [
      "Shahul brings three decades of experience in operations, customer delivery and business development, across telecom, IT services and food retail.",
      "An engineer by background, from MCI Worldcom, he has managed large telecom programmes at Reliance and spent 13 years as Chief Operating Officer of Excelencia, where he is still an advisor. He knows small business from the owner’s side too, through his family’s restaurant, Great Moghul Briyani.",
      "He also founded Donateameal.net, which cooks and delivers donated meals to people in need every day. Outside work he is a distance runner who mentors others to start.",
    ],
    li: "https://www.linkedin.com/in/shahulhameed",
  },
];
const person = (p: Person) => `<article><div><h3>${p.name}</h3><p class="role">${env(p.key + "_TITLE", p.role)}</p><p class="line">${p.line}</p><a class="link" href="${p.li}">${LI}LinkedIn</a></div><div class="bio">${(Bun.env[p.key + "_BIO"] || "").trim() ? `<p>${env(p.key + "_BIO", "")}</p>` : p.bio.map((x) => `<p>${x}</p>`).join("")}</div></article>`;
const company = () => shell("/company", "Company | Integrata", "Integratatech.ai Pvt Ltd builds business software in Chennai for India, Hong Kong and the GCC. Meet the founders and see how we build.", `
<section class="hero"><div class="w lead"><p class="who">Integratatech.ai Pvt Ltd</p><h1>An AI software company from Chennai</h1><p class="intro">We build software for work that runs on forms, approvals and due dates. We know the rules behind the paperwork, and we build AI that works within them.</p><div class="acts"><a class="btn" href="/#products">See our products</a><a class="link" href="mailto:${MAIL}">Talk to us</a></div></div></section>
<section id="founders"><div class="w"><h2>Founders who have done the work</h2><p class="intro">Between them, Sambamurthy and Shahul have more than 60 years of experience building software, running delivery teams and owning businesses in India and the Gulf.</p><div class="ppl">${TEAM.map(person).join("")}</div></div></section>
<section class="sky"><div class="w"><h2>How we build</h2><div class="feats">${RULES.map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join("")}</div></div></section>`);

// Each picture's address carries a mark of its contents, so browsers can keep it but fetch a replaced one at once.
const marked = (html: string) => html.replace(/\/img\/[\w-]+\.webp/g, (f) => `${f}?v=${Bun.hash(readFileSync(import.meta.dir + f)).toString(36).slice(0, 6)}`);
const PAGES: Record<string, string> = Object.fromEntries(Object.entries({ "/": home(), "/company": company(), ...Object.fromEntries(P.map((p) => [`/${p.slug}`, product(p)])) }).map(([k, h]) => [k, marked(h)]));
const ICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#1f2758"/><circle cx="16" cy="9" r="3.4" fill="#e2343f"/><rect x="13" y="14.5" width="6" height="11.5" rx="1" fill="#fff"/></svg>`;
const ROBOTS = `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`;
const SITEMAP = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(PAGES).map((k) => `<url><loc>${SITE}${k}</loc></url>`).join("")}</urlset>`;
const FILES: Record<string, [string, string]> = { "/icon.svg": [ICON, "image/svg+xml"], "/robots.txt": [ROBOTS, "text/plain"], "/sitemap.xml": [SITEMAP, "application/xml"] };

if (Bun.env.EXPORT_DIR) {
  // Relative links, so the folder works on any host.
  const rel = (h: string) => h.replace(/(href|src|srcset)="\/(?!\/)([^"#]*)(#[^"]*)?"/g, (_, a, p, x = "") => `${a}="${p === "" ? "index.html" : p.includes(".") ? p : p + ".html"}${x}"`);
  for (const [k, h] of Object.entries(PAGES)) await Bun.write(`${Bun.env.EXPORT_DIR}/${k === "/" ? "index" : k.slice(1)}.html`, rel(h));
  for (const [k, [b]] of Object.entries(FILES)) await Bun.write(Bun.env.EXPORT_DIR + k, b);
  for (const k of ["/logo.png", ...Object.keys(SIZES).map((n) => `/img/${n}.webp`)]) await Bun.write(Bun.env.EXPORT_DIR + k, Bun.file(import.meta.dir + k));
} else {
  Bun.serve({
  port: Number(Bun.env.PORT) || 3000,
  async fetch(req) {
    const url = new URL(req.url), host = (req.headers.get("host") || "").toLowerCase();
    if (host === "integratatech.ai") return Response.redirect(SITE + url.pathname + url.search, 301);
    const path = (url.pathname.replace(/\/+$/, "").replace(/\/index\.html$|\.html$/, "") || "/").toLowerCase();
    const SEC = { "x-content-type-options": "nosniff", "referrer-policy": "strict-origin-when-cross-origin", "x-frame-options": "SAMEORIGIN" };
    if (path === "/health") return new Response("ok");
    if (path === "/logo.png" || /^\/img\/[a-z0-9-]+\.webp$/.test(path)) {
      const file = Bun.file(import.meta.dir + path);
      if (!(await file.exists())) return new Response("Not found", { status: 404 });
      return new Response(file, { headers: { "cache-control": "public, max-age=604800", ...SEC } });
    }
    const f = FILES[path];
    if (f) return new Response(f[0], { headers: { "content-type": f[1], "cache-control": "public, max-age=86400", ...SEC } });
    const page = PAGES[path];
    if (!page) return Response.redirect("/", 302);
    // Browsers ask for the page every time, so every page shows an update at once; unchanged pages answer 304.
    const etag = `"${Bun.hash(page).toString(36)}"`, headers = { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache", etag, ...SEC };
    return (req.headers.get("if-none-match") || "").includes(etag) ? new Response(null, { status: 304, headers }) : new Response(page, { headers });
  },
});
}
