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
    slug: "statutra", name: "Statutra", tab: "CS and CA firms",
    who: "For company secretaries and chartered accountancy firms",
    line: "Secretarial compliance, filings and meetings on one platform",
    lead: "Statutra determines each client company’s obligations under the Companies Act, manages every filing from draft to MCA approval, and maintains the related meetings, minutes and statutory registers.",
    shots: ["Compliance calendar across all client companies", "Board meeting, from agenda to signed minutes", "MGT-7 data, prepared from company records"],
    points: ["Due dates calculated from each client’s profile", "Independent review before every filing", "AOC-4 XBRL documents generated from your data"],
    ai: [
      ["Company document extraction", "Reads master data, incorporation certificates, challans, annual returns and audited financials, so your team verifies details instead of entering them."],
      ["Draft form verification", "Reads the draft MCA form before filing and highlights differences from the client’s records."],
      ["Minutes and resolutions", "Prepares drafts from the meeting record and your notes, with checks that resolutions remain word for word."],
      ["Filing identification", "Reviews board and general meeting papers and identifies the filings that arise from them."],
      ["Notes to accounts", "Proposes values for the AOC-4 XBRL document for your review and approval."],
      ["User assistance", "Answers questions on using Statutra, with references to the relevant section of the manual."],
    ],
    control: "A company secretary reviews every draft before it is saved. In meeting drafts, names and company numbers are replaced with codes before text is sent to the AI. AI can be disabled for your firm.",
    groups: [
      ["Compliance calendar", ["AOC-4, MGT-7, DPT-3, MSME-1, board meetings and AGM", "Event-based filings such as DIR-12, with late-fee estimates", "Optional GST, income-tax and TDS due dates"]],
      ["Filings", ["Workflow from preparation to MCA approval", "Separation of preparer and approver", "Chrome extension to populate the MCA portal"]],
      ["Meetings", ["Agenda, notice, attendance, outcomes and signed minutes", "Checks on notice period, quorum and meeting intervals", "Resolutions linked to the resulting filings"]],
      ["Statutory registers", ["Six registers generated from client records", "Print and Excel export", "Alerts for shareholding discrepancies"]],
      ["Regulatory updates", ["Rule changes reviewed by Integrata", "Affected clients identified for each update", "Email notification on publication"]],
      ["Practice management", ["Roles for partners, executives and clients", "Client approvals, document requests and billing", "Two-factor authentication and audit log"]],
    ],
    app: "https://statutra.integratatech.ai", trial: "https://statutra.integratatech.ai/signup",
  },
  {
    slug: "vendorgate", name: "VendorGate", tab: "Procurement teams",
    who: "For procurement, finance and master data teams",
    line: "Supplier onboarding and verification, from invitation to invoice",
    lead: "Suppliers complete their own profile and submit their documents. VendorGate verifies the details against government registries, routes them for approval, and transfers approved suppliers to your ERP.",
    shots: ["Supplier register with current status", "Onboarding performance and turnaround", "Supplier record with risk and re-verification dates"],
    points: ["Self-service supplier registration", "Automated GSTIN, PAN, bank and sanctions checks", "Integration with SAP, Dynamics and Oracle EBS"],
    ai: [
      ["Supplier document extraction", "Reads GST certificates, PAN cards, cancelled cheques, trade licences and VAT certificates, in English and Arabic."],
      ["Discrepancy detection", "Alerts reviewers when a document differs from the information the supplier entered."],
      ["Approval summaries", "Provides approvers with a summary, a recommendation and suggested questions for the supplier."],
      ["Natural-language queries", "Answers questions such as “Which suppliers have a certificate expiring in 90 days?”"],
      ["Supplier guidance", "Converts reviewer remarks into a clear list of corrections, linked to the relevant section of the form."],
      ["Contract analysis", "Identifies dates, notice periods, value and renewal terms, with a reference to the source text."],
    ],
    control: "Approval decisions always rest with your team. In reviews, supplier guidance and contracts, names and numbers are replaced with codes before text is sent to the AI. AI remains off until you enable it for your workspace.",
    groups: [
      ["Onboarding", ["Invitation, self-service profile and multi-level approval", "Configurable forms, documents and workflow", "Supplier access by one-time code"]],
      ["Verification", ["India: GSTIN, PAN, bank, MCA and Udyam", "GCC: commercial registration, VAT and IBAN", "Sanctions and politically exposed person screening"]],
      ["Contract management", ["Dates, notice periods and obligations", "Nightly review of contracts that need a decision", "Suggestions to act on, dismiss or defer"]],
      ["Supplier records", ["Re-approval of critical changes", "Document expiry monitoring and re-verification", "Blocking and reinstatement with recorded reasons"]],
      ["Orders and invoices", ["Purchase orders from Oracle EBS", "Order acceptance and invoice submission by suppliers", "Shared mailbox for buyers and suppliers"]],
      ["Security and privacy", ["Two-factor authentication, with PAN and bank data encrypted", "DPDP Act notices, consent, export and erasure", "English and Arabic interface"]],
    ],
    app: "https://vendorgate.integratatech.ai", trial: "https://vendorgate.integratatech.ai/signup",
  },
  {
    slug: "quayly", name: "Quayly", tab: "Freight forwarders",
    who: "For freight forwarders and C&amp;F agents",
    line: "Freight rate procurement, comparison and customer quotations",
    lead: "Quayly sends one rate request to all your partner agents, reads their replies, and presents the charges on a comparable basis. The selected offer becomes a customer quotation with your margin applied.",
    shots: ["Agent quotations compared by charge", "Agent quotations extracted from email", "Customer quotation with margin applied"],
    points: ["One rate request to all partner agents", "Replies read from email, PDF, Excel and scans", "Customer quotations with your margin applied"],
    ai: [
      ["Email classification", "Identifies rate requests, agent replies and other correspondence, and prepares a draft request from each enquiry."],
      ["Quotation extraction", "Reads email text, PDF, Excel and scanned quotations, and assigns every charge to a standard heading."],
      ["Margin recommendation", "Learns from quotations won and lost to recommend the margin with the best expected profit."],
      ["Agent selection and follow-up", "Ranks agents by route, forecasts response times and indicates when a reminder is due."],
      ["Delay prediction", "Identifies shipments at risk of delay, so customers can be informed in advance."],
      ["Invoice verification", "Compares agent invoices with quoted and booked costs before payment."],
    ],
    control: "Your team selects the agent, sets the margin and issues the quotation. Each extraction carries a confidence level to guide your review.",
    groups: [
      ["Rate requests", ["One RFQ to multiple partner agents", "Sent from your own mailbox", "Agents reply by email, with no installation"]],
      ["Comparison", ["Extraction from email, PDF, Excel and scans", "Charges aligned by leg, basis and currency", "Comparison with your stored rate cards"]],
      ["Quotations", ["PDF quotations with your margin applied", "Sea and air freight, customs and trucking", "Quotations for partner agents"]],
      ["Operations", ["Jobs and consolidations", "Shipment tracking", "Customer portal for new requests"]],
      ["Integration", ["Customer purchase orders from VendorGate", "Connection to your own mailbox", "API for other business systems"]],
      ["Administration", ["Roles and permissions", "Two-factor authentication", "Separate data for each company"]],
    ],
    app: "https://quayly.integratatech.ai", trial: "https://quayly.integratatech.ai/?signup",
  },
  {
    slug: "smartappt", name: "SmartAppt", tab: "Apartment associations",
    who: "For apartment owners’ associations and management committees",
    line: "Dues, expenses and accounts for residential communities",
    lead: "Residents pay online, receive receipts, pre-approve visitors and raise service requests from their phone. The committee maintains complete accounts, with full transparency on how funds are used.",
    shots: ["Maintenance bills and payment status by flat", "Expense register, visible to all residents", "Resident billing on mobile"],
    points: ["Online collections with automatic receipts", "Approved expenses, visible to all residents", "Financial statements ready for the AGM"],
    ai: [
      ["Resident assistant", "Answers questions on dues, payments and receipts from the resident’s own account."],
      ["Committee assistant", "Reports on collections, overdue flats, open tickets and ledger balances on request."],
      ["Voice support", "Residents can ask questions aloud and hear the response."],
      ["Guided requests", "Prepares tickets, visitor approvals and UPI payment reports for confirmation by the user."],
      ["Explanations", "Explains charges, procedures and terms, and directs users to the relevant screen."],
      ["Role-based access", "Residents see their own account. Committee members see the information their role permits."],
    ],
    control: "Amounts are taken from your books, and the assistant is designed not to generate figures of its own. Nothing is saved until the user confirms it.",
    groups: [
      ["Maintenance dues", ["Fixed or area-based maintenance charges", "Online payment through Razorpay", "Automatic receipts and late-payment penalties"]],
      ["Expense control", ["Approval before expenditure", "Budgets and recurring expenses", "Transparency page for residents"]],
      ["Accounting", ["Double-entry accounts with a ledger for each flat", "Income and expenditure, and balance sheet", "Reports for the AGM"]],
      ["Community management", ["Announcements and circulars", "Central repository for by-laws, minutes and contracts", "Maintenance tickets with status tracking"]],
      ["Visitor management", ["Visitor pre-approval by residents", "Check-in for gate staff", "Visitor log for the committee"]],
      ["Administration", ["Sign-in by phone number and PIN", "Roles for committee, residents and gate staff", "Separate data for each association"]],
    ],
    app: "https://smartapptgold.integratatech.ai", trial: "https://smartapptgold.integratatech.ai/register",
  },
  {
    slug: "smarterp", name: "SmartERP", tab: "Trading and manufacturing",
    who: "For trading and manufacturing MSMEs",
    line: "Integrated ERP for sales, inventory, production, GST and accounts",
    lead: "SmartERP brings together sales, purchasing, inventory, manufacturing and financial accounting, with GST and export compliance built in. An AI assistant answers business questions directly from your books.",
    shots: ["Business overview: sales, purchases, profit and cash", "GSTR-1, prepared from sales invoices", "Sales invoice register"],
    points: ["GSTR-1 and GSTR-3B prepared from your entries", "Supplier bills captured by AI", "Business questions answered from your books"],
    ai: [
      ["Business queries", "Answers questions such as “What was our profit last quarter?” from your own books."],
      ["Coverage across functions", "Covers sales, purchases, inventory, orders, cash and bank, GST, profit and the balance sheet."],
      ["Supplier bill capture", "Reads a PDF or photograph and fills in the supplier, bill number, date and line items."],
      ["Bill and receipt comparison", "Presents the supplier’s bill alongside goods received, so that differences are visible."],
      ["GST position", "Reports output tax, input tax credit and net payable for any period, based on your entries."],
      ["Contextual follow-up", "Supports follow-up questions and states any assumption made, such as the reporting period."],
    ],
    control: "The assistant has read-only access to your data. Bills captured by AI are posted only by your team, and access to the assistant is controlled by role.",
    groups: [
      ["Sales", ["Orders, delivery notes, invoices and returns", "Automatic CGST, SGST and IGST calculation", "Foreign-currency invoicing"]],
      ["Purchasing", ["Matching of orders, goods receipts and bills", "AI capture of supplier bills", "Returns and recurring expenses"]],
      ["Inventory and production", ["Stock ledger and valuation", "Inter-branch transfers", "Production orders with bill of materials"]],
      ["Financial accounting", ["Ledger, trial balance, and profit and loss", "Schedule III balance sheet", "Fixed assets and depreciation"]],
      ["GST and exports", ["GSTR-1, including exports, and GSTR-3B", "Exports under LUT and bond", "Shipping bill and bill of entry"]],
      ["Administration", ["Roles and permissions", "Branches with separate GSTINs", "Cloud or on-premises deployment"]],
    ],
    app: "https://erp.integratatech.ai", trial: "https://erp.integratatech.ai/register",
  },
  {
    slug: "designstudio", name: "Design Studio", tab: "Residential design",
    who: "For plot owners, builders and designers",
    line: "Residential planning with integrated structure and cost estimates",
    lead: "Describe a requirement in plain language, and Design Studio updates the floor plan, preliminary structure and cost estimate together. Each change is checked for room sizes and clearances, and against your brief.",
    shots: ["Floor plan, edited through written instructions", "Cost estimate, linked to the plan", "Preliminary structure, for engineering review"],
    points: ["Plan changes through written instructions", "Checks on room sizes, clearances and doors", "Cost estimates at three specification levels"],
    ai: [
      ["Plan editing by instruction", "Applies instructions such as “make the kitchen two feet wider” and repeats every check."],
      ["Clarification", "Offers alternatives when an instruction can be interpreted in more than one way."],
      ["Layout generation", "Produces several layouts from your plot and room requirements for comparison."],
      ["Issue resolution", "Resolves overlaps, clearance and door conflicts step by step, with each step recorded."],
      ["Alignment with the brief", "Adjusts the plan towards the rooms and sizes in your brief, within the limits of the plot."],
      ["Budget alignment", "Recommends changes in material specification when the estimate exceeds your budget."],
    ],
    control: "Every change can be reversed. Work completed by the AI agents remains a draft until you accept it, and the structure requires sign-off by a qualified engineer.",
    groups: [
      ["Site and layout", ["Plot size, setbacks and orientation", "Suggested layouts based on the plot", "Independent house or stilt-plus-floors"]],
      ["Editing", ["Written instructions", "Undo, redo and version comparison", "Impact shown for each change"]],
      ["Design checks", ["Overlaps, clearances and door swings", "Compliance with your brief", "AI assistance to resolve issues"]],
      ["Structure", ["Preliminary columns, beams and footings", "Concrete and steel quantities", "Basis for review by your structural engineer"]],
      ["Cost estimation", ["Bill of quantities measured from the plan", "Basic, standard and premium rates", "Budget monitoring"]],
      ["Collaboration", ["Read-only links for family and builders", "Opens within WhatsApp", "Secure sign-in by email code"]],
    ],
    app: "https://design.integratatech.ai", trial: "https://design.integratatech.ai/",
  },
];

// Pixel sizes, so pages do not jump while pictures load.
const SIZES: Record<string, [number, number]> = {"cap-answers": [1300, 668], "cap-drafts": [1380, 735], "cap-agents": [1202, 648], "cap-advice": [1380, 687], "cap-read": [1330, 625], "designstudio-1": [1800, 1125], "designstudio-2": [1400, 875], "designstudio-3": [1400, 875], "designstudio-c": [1095, 840], "quayly-1": [1800, 1125], "quayly-2": [1400, 875], "quayly-3": [1400, 875], "quayly-c": [1100, 844], "smartappt-1": [1800, 1125], "smartappt-2": [1400, 875], "smartappt-3": [780, 1300], "smartappt-c": [1100, 662], "smarterp-1": [1800, 1125], "smarterp-2": [1400, 875], "smarterp-3": [1400, 875], "smarterp-c": [870, 668], "statutra-1": [1800, 1125], "statutra-2": [1400, 875], "statutra-3": [1400, 875], "statutra-c": [1100, 795], "vendorgate-1": [1800, 1125], "vendorgate-2": [1400, 875], "vendorgate-3": [1400, 875], "vendorgate-c": [1100, 732]};
const TICK = `<svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
const LI = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>`;
const ticks = (xs: string[]) => `<ul class="ticks">${xs.map((x) => `<li>${TICK}<span>${x}</span></li>`).join("")}</ul>`;
const tryIt = (href: string) => `<a class="btn" href="${href}">Start a free trial</a>`;
const size = (f: string) => { const [w, h] = SIZES[f]; return `width="${w}" height="${h}"`; };
const shot = (p: Product, n: 1 | 2 | 3, eager = false) => `<figure class="shot${p.slug === "smartappt" && n === 3 ? " tall" : ""}"><picture>${n === 1 ? `<source media="(max-width:700px)" srcset="/img/${p.slug}-c.webp">` : ""}<img src="/img/${p.slug}-${n}.webp" ${size(`${p.slug}-${n}`)} alt="${p.name} screen: ${p.shots[n - 1]}"${eager ? "" : ' loading="lazy"'}></picture><figcaption>${p.shots[n - 1]}</figcaption></figure>`;

const CSS = `
:root{--navy:#1f2758;--deep:#141a3d;--red:#d42a36;--ink:#161b3a;--mute:#545b7c;--line:#dfe1ec;--sky:#dfe5fb;--ok:#13794f}
*{box-sizing:border-box;margin:0;min-width:0}html{scroll-behavior:smooth;scroll-padding-top:84px}
body{font:18.5px/1.55 Sansita,system-ui,sans-serif;letter-spacing:.012em;-webkit-text-stroke:.3px currentColor;color:var(--ink);background:#fff;overflow-x:clip;-webkit-font-smoothing:antialiased}
a{color:inherit}ul,ol,dl{list-style:none;padding:0}img,svg{display:block;max-width:100%}
h1,h2,h3{-webkit-text-stroke:0;letter-spacing:0;font-weight:900;line-height:1.1;text-wrap:balance}h1{font-size:clamp(35px,4.8vw,60px)}h2{font-size:clamp(31px,3.7vw,46px)}h3{font-size:22px;font-weight:800;line-height:1.2}
:focus-visible{outline:3px solid #7f95f5;outline-offset:3px;border-radius:6px}
.w{max-width:1180px;margin:auto;padding-inline:24px}section{padding-block:clamp(48px,6vw,76px)}
.btn{display:inline-flex;align-items:center;min-height:48px;padding:10px 24px;border-radius:8px;background:var(--red);color:#fff;font-weight:700;text-decoration:none}.btn:hover{background:#b9202c}
.link{font-weight:700;text-underline-offset:5px;text-decoration-thickness:1.5px;display:inline-flex;align-items:center;min-height:44px}
.acts{display:flex;flex-wrap:wrap;gap:12px 26px;align-items:center}
.tick{width:20px;height:20px;flex:none;fill:none;stroke:var(--ok);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.ticks{display:grid;gap:10px}.ticks li{display:flex;gap:10px}.ticks .tick{margin-top:4px}
.intro{max-width:640px;color:var(--mute);font-size:20.5px;margin-top:18px}
header{position:sticky;top:0;z-index:9;background:#fff;border-bottom:1px solid var(--line)}header .w{display:flex;align-items:center;gap:30px;min-height:72px}
.logo{margin-right:auto}.logo img{width:118px;height:auto}header nav{display:flex;gap:28px}header nav a{text-decoration:none;font-weight:600;padding-block:10px}header nav a:hover{text-decoration:underline;text-underline-offset:6px}header .btn{min-height:44px;padding-inline:18px;font-size:16px}
.hero{background:var(--navy);color:#fff}.hero .intro{color:#ccd3f0}.hero .tick{stroke:#8fe0bb}
.light .tabs,.light .tabs button{border-color:var(--line)}.light .tabs button{color:var(--mute)}.light .tabs button:hover{color:var(--ink)}.light .tabs button[aria-selected=true],.light .tabs button[aria-selected=true]:hover{background:var(--navy);color:#fff}.light .say{color:var(--mute);margin-top:12px}.light .close img{border:1px solid var(--line);box-shadow:10px 10px 0 var(--sky)}.light .close figcaption{color:var(--mute)}.light .pane .ticks{margin:18px 0 0}
.pick{display:grid;grid-template-columns:215px minmax(0,1fr);gap:clamp(24px,4vw,56px);margin-top:32px}
.tabs{letter-spacing:0;display:grid;align-content:start;border-top:1px solid #46508a}.tabs button{all:unset;box-sizing:border-box;cursor:pointer;min-height:54px;display:flex;align-items:center;padding:8px 14px;border-bottom:1px solid #46508a;font-weight:600;color:#ccd3f0}.tabs button:hover{color:#fff}.tabs button:focus-visible{outline:3px solid #aebcff;outline-offset:-3px}.tabs button[aria-selected=true],.tabs button[aria-selected=true]:hover{background:#fff;color:var(--navy);font-weight:800}
.pane{display:grid;grid-template-columns:minmax(0,.78fr) minmax(0,1.22fr);gap:clamp(24px,4vw,52px);align-items:start}.pane[hidden]{display:none}.pane h3{font-weight:900;font-size:clamp(25px,2.4vw,30px)}.pane .nm{font-weight:700;margin-bottom:10px;color:#ccd3f0}.pane .ticks{margin:22px 0 26px}
.close img{width:100%;height:auto;border-radius:6px;box-shadow:10px 10px 0 #2f3974}.close figcaption{color:#ccd3f0;font-size:15px;margin-top:20px}
.sky{background:var(--sky)}
.open{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:clamp(40px,6vw,88px);align-items:center}.open .acts{margin-top:32px}
.asks h2{font-size:19.5px;line-height:1.4;margin-bottom:10px;color:#ccd3f0;font-weight:600}.asks a{display:block;padding:15px 0;border-top:1px solid #46508a;text-decoration:none}.asks b{display:block;font-size:20.5px;line-height:1.35}.asks span{display:block;color:#ccd3f0;font-size:17.5px;line-height:1.45;margin-top:3px}.asks a:hover b{text-decoration:underline;text-underline-offset:5px}
.seen{font-size:17.5px;color:var(--mute);margin-top:18px}.seen a{font-weight:700;color:var(--ink);text-underline-offset:4px}
.facts a{text-underline-offset:4px}.facts{background:var(--deep);color:#fff;padding-block:30px}.facts dl{display:grid;grid-template-columns:repeat(3,1fr);gap:20px 48px}.facts dt{color:#aeb7dc;font-size:16px}.facts dd{font-weight:600;line-height:1.45;margin-top:3px}
.end{background:var(--navy);color:#fff}.end .w{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:30px}.end p{color:#ccd3f0;margin-top:12px;max-width:560px}
.lead h1{max-width:820px}.lead .acts{margin:28px 0 48px}.shot img{width:100%;height:auto;border-radius:8px;border:1px solid var(--line)}.shot figcaption{font-weight:600;margin-top:14px}.hero .shot img{border:0}.hero .shot figcaption{color:#ccd3f0}.hero:has(.shot){padding-bottom:48px}.lead .acts:last-child{margin-bottom:0}
.inside{padding-top:0}.two-up{display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:40px;align-items:start}.tall img{max-width:340px;margin-inline:auto}.tall picture{display:block;background:var(--sky);border-radius:8px;padding:28px 28px 0;overflow:hidden;aspect-ratio:1400/875}.note{color:var(--mute);font-size:16px;margin-top:28px}
.who{font-weight:700;color:#ccd3f0;margin-bottom:14px}
.feats{display:grid;grid-template-columns:repeat(3,1fr);gap:44px 48px;margin-top:44px}.feats>div{border-top:2px solid var(--ink);padding-top:16px}.feats p{margin-top:10px;color:var(--mute)}.feats .seen{font-size:16px}.feats.four{grid-template-columns:repeat(4,1fr);gap:32px 36px}#products~.end{background:var(--deep)}.control{max-width:820px;margin-top:44px;color:var(--mute)}.control b{color:var(--ink)}.feats ul{margin-top:12px;display:grid;gap:9px;color:var(--mute);font-size:17.5px}
.ppl{margin-top:48px}.ppl article{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.7fr);gap:24px 64px;border-top:2px solid var(--ink);padding:28px 0 56px}.ppl h3{font-size:28px;font-weight:900}.ppl .role{color:var(--mute);font-weight:600;margin-top:6px}.ppl .line{font-weight:700;line-height:1.4;margin:16px 0 8px}.ppl .link svg{width:20px;margin-right:8px;color:#0a66c2}.bio{display:grid;gap:16px;align-content:start}
footer{padding:52px 0 40px;font-size:16px;color:var(--mute)}footer .w{display:grid;grid-template-columns:1.5fr 2fr 1fr;gap:36px}footer a{text-decoration:none;display:inline-block;padding:5px 0}footer a:hover{text-decoration:underline}footer .two{columns:2}footer .logo img{margin-bottom:14px}.legal{grid-column:1/-1;border-top:1px solid var(--line);padding-top:20px}
.menu{position:relative}.menu summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:5px;font-weight:600;padding-block:10px}.menu summary::-webkit-details-marker{display:none}.menu summary svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.menu[open] summary svg{transform:rotate(180deg)}
.menu ul{position:absolute;top:calc(100% + 13px);left:-20px;width:390px;max-height:calc(100vh - 90px);overflow:auto;background:#fff;border:1px solid var(--line);border-top:3px solid var(--navy);box-shadow:0 14px 30px #141a3d2b;padding:6px 0}.menu li a{display:block;padding:10px 20px;line-height:1.4}.menu li b{display:block;font-weight:700}.menu li span{color:var(--mute);font-size:15.5px;font-weight:400}header .menu li a:hover{background:var(--sky);text-decoration:none}.menu a[aria-current]{box-shadow:inset 4px 0 0 var(--red)}
@media(max-width:980px){.pick{grid-template-columns:1fr}.tabs{grid-template-columns:1fr 1fr 1fr;border-left:1px solid #46508a}.tabs button{border-right:1px solid #46508a}.feats,.feats.four{grid-template-columns:1fr 1fr}}
@media(max-width:700px){.w{padding-inline:18px}header .w{gap:18px;min-height:64px}.logo img{width:96px}header nav{gap:16px;font-size:16px}header .btn{display:none}.menu{position:static}.menu summary{gap:2px}.menu ul{top:100%;left:0;right:0;width:auto;max-height:calc(100vh - 64px);max-height:calc(100dvh - 64px)}.tabs{grid-template-columns:1fr 1fr;font-size:16px}.pick{margin-top:30px}.open,.facts dl,.pane,.two-up,.feats,.ppl article,footer .w{grid-template-columns:1fr}.close img{box-shadow:6px 6px 0 #2f3974}.tall picture{aspect-ratio:1/1.1}.intro{font-size:18.5px}.feats,.feats.four{gap:32px;grid-template-columns:1fr}.asks li:nth-child(n+4){display:none}.open{gap:32px}.facts dl{gap:16px}}
@media(max-width:380px){header .w{gap:10px}header nav{gap:11px;font-size:15px}.logo img{width:84px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}`;

// The Products list in the header: one entry per product in P, so a new product appears here by itself.
const menu = (path: string) => `<details class="menu"><summary>Products<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5l6 6 6-6"/></svg></summary><ul>${P.map((p) => `<li><a href="/${p.slug}"${path === "/" + p.slug ? ' aria-current="page"' : ""}><b>${p.name}</b><span>${p.who}</span></a></li>`).join("")}</ul></details>`;
const MENU_JS = `<script>{const m=document.querySelector('.menu'),s=m.firstElementChild;document.addEventListener('click',e=>{if(!m.contains(e.target)||e.target.closest('.menu a'))m.open=false});m.addEventListener('keydown',e=>{if(e.key==='Escape'&&m.open){m.open=false;s.focus()}});m.addEventListener('focusout',e=>{if(e.relatedTarget&&!m.contains(e.relatedTarget))m.open=false})}</script>`;

const shell = (path: string, title: string, desc: string, body: string, trial = "/#products") => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta property="og:url" content="${SITE}${path}">
<link rel="canonical" href="${SITE}${path}"><meta name="theme-color" content="#1f2758"><link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Sansita:wght@400;700;800;900&display=swap" rel="stylesheet">
<style>${CSS}</style></head><body>
<header><div class="w"><a class="logo" href="/"><img src="/logo.png" width="355" height="96" alt="Integrata home"></a><nav aria-label="Main">${menu(path)}<a href="/company">Company</a><a href="#contact">Contact</a></nav>${tryIt(trial)}</div></header>
<main>${body}
<section class="end" id="contact"><div class="w"><div><h2>Evaluate with a free trial</h2><p>Every product is available on a free trial, so your team can assess it with your own data. For enquiries, write to <a href="mailto:${MAIL}">${MAIL}</a>.</p></div>${tryIt(trial)}</div></section></main>
<footer><div class="w"><div class="logo"><img src="/logo.png" width="355" height="96" alt="Integrata"><p>AI-powered business applications for India, Hong Kong and the GCC. Based in Chennai.</p></div><ul class="two">${P.map((p) => `<li><a href="/${p.slug}">${p.name}</a></li>`).join("")}</ul><ul><li><a href="/company">Company</a></li><li><a href="mailto:${MAIL}">${MAIL}</a></li></ul><p class="legal">© ${YEAR} Integratatech.ai Pvt Ltd. Product screens show sample data.</p></div></footer>
${MENU_JS}</body></html>`;

// Home page. `in` lists the products that prove a claim; `img` is a close-up in /img. Claim only what those products do.
type Cap = { tab: string; title: string; text: string; points: string[]; in: string[]; img: string; alt: string };
const AI: Cap[] = [
  {
    tab: "Document processing", title: "Document processing in any format",
    text: "Quotations, certificates, bills, challans and financial statements are read automatically. The details are placed in the relevant fields and presented to your team for confirmation.",
    points: ["Email, PDF, Excel and scanned documents", "English and Arabic documents", "Draft requests prepared from customer enquiries"],
    in: ["quayly", "vendorgate", "smarterp", "statutra"], img: "cap-read", alt: "Freight quotations extracted from agent emails in Quayly",
  },
  {
    tab: "AI agents", title: "AI agents for multi-step work",
    text: "Set the objective, and the agent proposes changes, checks each one against the rules and presents the result. Nothing is applied until you accept it.",
    points: ["House layouts based on the plot and the brief", "Identification and resolution of design issues", "Alternative options for comparison"],
    in: ["designstudio"], img: "cap-agents", alt: "AI agents in Design Studio, for layout, brief, issues and budget",
  },
  {
    tab: "Recommendations", title: "Recommendations from your own data",
    text: "Past transactions are analysed to recommend the next step, together with the reasoning behind it.",
    points: ["Margin with the best expected profit", "Freight agent selection and expected response time", "Early warning of shipment delays"],
    in: ["quayly"], img: "cap-advice", alt: "Margin recommendation in Quayly, with win probability and expected profit",
  },
  {
    tab: "Business queries", title: "Business answers in plain language",
    text: "Ask a question in everyday language. The assistant retrieves the answer from your own records, without the need to prepare a report.",
    points: ["Sales, receivables, inventory, GST and profit", "Suppliers, documents and approvals", "Maintenance dues, collections and expenses"],
    in: ["smarterp", "vendorgate", "smartappt"], img: "cap-answers", alt: "Natural-language search across suppliers in VendorGate",
  },
  {
    tab: "Drafting", title: "Drafts prepared for your review",
    text: "First drafts are prepared from the facts on record. Your team reviews, edits and decides what is issued.",
    points: ["Board minutes and resolutions", "Approval summaries with suggested questions", "Correction lists for suppliers"],
    in: ["statutra", "vendorgate"], img: "cap-drafts", alt: "Board meeting record in Statutra, the basis for draft minutes",
  },
];
const TRUST: [string, string][] = [
  ["Human approval", "AI prepares the work. Supplier approvals, statutory filings and payments are always completed by a person."],
  ["Answers based on your records", "Assistants retrieve figures from your own data and are designed not to estimate. In SmartERP, the assistant has read-only access."],
  ["Data minimisation", "In VendorGate reviews and Statutra minutes, names and numbers can be replaced with codes before text is sent to the AI."],
  ["Administrative control", "AI can be disabled for your workspace in VendorGate and Statutra. Rules and checks continue to operate without it."],
];
// Example requests, and what the product does in response.
const ASKS: [ask: string, does: string, slug: string][] = [
  ["Which customers owe more than ₹1 lakh?", "SmartERP answers from your books", "smarterp"],
  ["Compare these four freight quotations", "Quayly extracts and aligns every charge", "quayly"],
  ["Is this supplier ready for approval?", "VendorGate summarises the points to review", "vendorgate"],
  ["Draft the minutes of this board meeting", "Statutra prepares them from the meeting record", "statutra"],
  ["Widen the second bedroom by two feet", "Design Studio updates and checks the plan", "designstudio"],
];
const FACTS: [string, string][] = [
  ["Markets", "India, Hong Kong and the GCC"],
  ["Expertise", "Company law, procurement, freight, GST and accounting"],
  ["Leadership", `<a href="/company#founders">More than 60 years of combined founder experience</a>`],
];
const seen = (c: Cap) => { const a = c.in.map((x) => `<a href="/${x}${AI.includes(c) ? "#ai" : ""}">${P.find((p) => p.slug === x)!.name}</a>`); return `<p class="seen">Available in ${a.length > 1 ? a.slice(0, -1).join(", ") + " and " + a.at(-1) : a[0]}</p>`; };

// Tabs on the left, one panel at a time: used for AI abilities and for products.
type Pick = { id: string; tab: string; text: string; pic: string };
const picker = (label: string, items: Pick[]) => `<div class="pick"><div class="tabs" role="tablist" aria-label="${label}">${items.map((x, i) => `<button role="tab" id="t-${x.id}" aria-controls="p-${x.id}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${x.tab}</button>`).join("")}</div><div class="panes">${items.map((x, i) => `<div class="pane" role="tabpanel" id="p-${x.id}" aria-labelledby="t-${x.id}"${i ? " hidden" : ""}><div>${x.text}</div>${x.pic}</div>`).join("")}</div></div>`;
const pic = (img: string, alt: string, note: string) => `<figure class="close"><img src="/img/${img}.webp" ${size(img)} alt="${alt}" loading="lazy"><figcaption>${note}</figcaption></figure>`;

const home = () => shell("/", "Integrata: AI-powered business applications with built-in compliance", "Integrata develops AI-powered business applications for compliance, procurement, freight, accounting and property management in India, Hong Kong and the GCC.", `
<section class="hero"><div class="w open"><div><h1>Business AI with compliance built in</h1><p class="intro">Integrata develops business applications that automate document processing, analysis and drafting in compliance, procurement, freight and accounting. Regulatory rules are built in, and your team retains final approval.</p><div class="acts"><a class="btn" href="#ai">Explore our AI capabilities</a><a class="link" href="mailto:${MAIL}">Contact us</a></div></div>
<div class="asks"><h2>Example requests</h2><ul>${ASKS.map(([a, d, slug]) => `<li><a href="/${slug}#ai"><b>“${a}”</b><span>${d}</span></a></li>`).join("")}</ul></div></div></section>
<section class="facts" aria-label="About Integrata"><div class="w"><dl>${FACTS.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join("")}</dl></div></section>
<section id="ai" class="light"><div class="w"><h2>AI capabilities</h2>
${picker("AI capabilities", AI.map((c) => ({ id: c.img, tab: c.tab, text: `<h3>${c.title}</h3><p class="say">${c.text}</p>${ticks(c.points)}${seen(c)}`, pic: pic(c.img, c.alt, c.alt) })))}</div></section>
<section class="sky"><div class="w"><h2>Responsible AI, under your control</h2><div class="feats four">${TRUST.map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join("")}</div></div></section>
<section class="hero" id="products"><div class="w"><h2>Products</h2>
${picker("Products by sector", P.map((p) => ({ id: p.slug, tab: p.tab, text: `<p class="nm">${p.name}</p><h3>${p.line}</h3>${ticks(p.points)}<div class="acts">${tryIt(p.trial)}<a class="link" href="/${p.slug}">Learn more</a></div>`, pic: pic(p.slug + "-c", `${p.name} screen: ${p.shots[0]}`, `${p.name}, shown with sample data`) })))}</div></section>
<script>document.querySelectorAll('[role=tablist]').forEach(L=>{const T=[...L.children],go=(t,f)=>{T.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});if(f)t.focus()};T.forEach((t,i)=>{t.onclick=()=>go(t);t.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();go(T[(i+d+T.length)%T.length],1)}}})})</script>`);

const RULES: [string, string][] = [
  ["AI with human oversight", "AI reads documents, answers questions and prepares drafts. Your team reviews and approves the outcome."],
  ["Complete audit trail", "Every change is recorded with what was changed, by whom and when."],
  ["Data protection", "Each customer’s data is kept separate, and sensitive details such as bank account numbers are encrypted."],
  ["Configurable to your policies", "Forms, approval levels and due-date rules are set to your policies, without custom development."],
  ["Integration with existing systems", "Our products connect with SAP, Microsoft Dynamics, Oracle EBS and Razorpay."],
  ["Flexible deployment", "Products run in our cloud. VendorGate and SmartERP can also be deployed on your own servers."],
];

const product = (p: Product) => shell(`/${p.slug}`, `${p.name}: ${p.line} | Integrata`, p.lead, `
<section class="hero"><div class="w lead"><p class="who">${p.name}. ${p.who}</p><h1>${p.line}</h1><p class="intro">${p.lead}</p><div class="acts">${tryIt(p.trial)}<a class="link" href="${p.app}">Sign in</a></div>${shot(p, 1, true)}</div></section>
<section class="sky" id="ai"><div class="w"><h2>AI capabilities in ${p.name}</h2><div class="feats">${p.ai.map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join("")}</div><p class="control"><b>Human oversight.</b> ${p.control}</p></div></section>
<section><div class="w"><h2>Features</h2><div class="feats">${p.groups.map(([t, xs]) => `<div><h3>${t}</h3><ul>${xs.map((x) => `<li>${x}</li>`).join("")}</ul></div>`).join("")}</div></div></section>
<section class="inside"><div class="w"><h2>Product screens</h2><div class="two-up">${shot(p, 2)}${shot(p, 3)}</div><p class="note">Actual product screens with sample data. Companies and individuals shown are fictitious.</p></div></section>`, p.trial);

type Person = { name: string; key: string; role: string; line: string; bio: string[]; li: string };
const TEAM: Person[] = [
  {
    name: "Sambamurthy", key: "SAMBAMURTHY", role: "Co-founder", line: "Managed lending and insurance solutions, and business technology in multiple NBFCs",
    bio: [
      "Sambamurthy leads product strategy and design at Integrata, from compliance and accounting requirements through to implementation. He brings more than 35 years of work experience, most of it in software for banks, lenders and insurers.",
      "His career covers both sides of financial technology. As a supplier, he worked in product engineering at Polaris, headed banking delivery and the insurance practice at 3i Infotech, and was Vice President of Software Services at Raqmiyat in Dubai. As a customer, he managed innovation and business technology at Bahrain Commercial Facilities Company and other NBFCs, gaining first-hand insight into how business systems perform long after delivery.",
      "This experience shapes the emphasis our products place on rules, approvals and auditability.",
    ],
    li: "https://www.linkedin.com/in/murthy-rs-42a8415",
  },
  {
    name: "Shahul Hameed", key: "SHAHUL", role: "Director and co-founder", line: "Leadership experience across technology companies, telecom programmes and a family business",
    bio: [
      "Shahul brings three decades of experience in operations, customer delivery and business development, across telecom, IT services and food retail.",
      "An engineer by background, from MCI Worldcom, he has managed large telecom programmes at Reliance and spent 13 years as Chief Operating Officer of Excelencia, where he is still an advisor. He also brings a business owner’s perspective through his family’s restaurant, Great Moghul Briyani.",
      "He is the founder of Donateameal.net, which prepares and delivers donated meals to people in need every day. He is also a distance runner who mentors new runners.",
    ],
    li: "https://www.linkedin.com/in/shahulhameed",
  },
];
const person = (p: Person) => `<article><div><h3>${p.name}</h3><p class="role">${env(p.key + "_TITLE", p.role)}</p><p class="line">${p.line}</p><a class="link" href="${p.li}">${LI}LinkedIn</a></div><div class="bio">${(Bun.env[p.key + "_BIO"] || "").trim() ? `<p>${env(p.key + "_BIO", "")}</p>` : p.bio.map((x) => `<p>${x}</p>`).join("")}</div></article>`;
const company = () => shell("/company", "Company | Integrata", "Integratatech.ai Pvt Ltd develops AI-powered business applications for compliance, procurement, logistics, accounting and property management in India, Hong Kong and the GCC.", `
<section class="hero"><div class="w lead"><p class="who">About Integrata</p><h1>AI-powered software for compliance and business operations</h1><p class="intro">Integratatech.ai develops business applications for corporate compliance, procurement, logistics, accounting and property management. Our products combine domain expertise with artificial intelligence, governed by clear controls and human approval. Based in Chennai, we build for organisations in India, Hong Kong and the GCC.</p><div class="acts"><a class="btn" href="/#products">Explore our products</a><a class="link" href="mailto:${MAIL}">Contact us</a></div></div></section>
<section id="founders"><div class="w"><h2>Leadership</h2><p class="intro">Our founders bring more than 60 years of combined experience in enterprise software, programme delivery and business management across India and the Gulf.</p><div class="ppl">${TEAM.map(person).join("")}</div></div></section>
<section class="sky"><div class="w"><h2>Our principles</h2><div class="feats">${RULES.map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join("")}</div></div></section>`);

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
