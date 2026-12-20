// ============================================================
// REBRAND GUIDE: edit THIS file only.
// Change the brand name, contact details, prices, catalogue,
// packages and FAQs here — the whole site updates itself.
// ============================================================
export const brand = {
  name: "OrbitDesk", suffix: "Remote Work OS",
  tagline: "Remote teams, one orbit.", city: "Remote-first, India",
  email: "demo@orbitdesk.example", phone: "+91 90000 10006",
  currency: "$", hero: "Your team,\nin one\ncalm orbit.", lede: "A complete SaaS landing and product website with interactive feature bento, ROI calculator, pricing toggle and demo booking \u2014 a polished, rebrand-ready product site.",
  calc: (a:number,b:number,money:(n:number)=>string)=>`A team of ${a} in ${b} meetings each weekly can reclaim about <strong>${Math.round(a*b*0.6)} hours</strong> a week with async updates — roughly <strong>${Math.round(a*b*0.6*52)} hours</strong> a year.`,
};
export const categories = ["Plan", "Meet", "Document", "Automate"];
export const items = [{name:"Async Standups",category:"Plan",price:12,blurb:"Written updates that replace the daily status call.",detail:"Written updates that replace the daily status call. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Decision Rooms",category:"Meet",price:18,blurb:"Structured threads where decisions actually close.",detail:"Structured threads where decisions actually close. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Living Docs",category:"Document",price:9,blurb:"Docs that update themselves from project activity.",detail:"Docs that update themselves from project activity. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Approval Flows",category:"Automate",price:14,blurb:"One-tap approvals with a full audit trail.",detail:"One-tap approvals with a full audit trail. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Focus Calendar",category:"Plan",price:11,blurb:"Meeting load balanced against deep-work blocks.",detail:"Meeting load balanced against deep-work blocks. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"AI Meeting Notes",category:"Meet",price:16,blurb:"Summaries, owners and deadlines extracted automatically.",detail:"Summaries, owners and deadlines extracted automatically. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Knowledge Search",category:"Document",price:8,blurb:"Answers cited from your own workspace.",detail:"Answers cited from your own workspace. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Onboarding Journeys",category:"Automate",price:13,blurb:"New joiners productive in days, not weeks.",detail:"New joiners productive in days, not weeks. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."}];
export const features = [
 {
  "title": "Bento feature explorer",
  "blurb": "Click through modules with live-feeling previews."
 },
 {
  "title": "ROI calculator",
  "blurb": "Meetings and headcount turned into hours saved."
 },
 {
  "title": "Pricing toggle",
  "blurb": "Monthly and annual plans with savings shown honestly."
 },
 {
  "title": "Demo booking",
  "blurb": "Pick a slot and team size; get an instant summary."
 },
 {
  "title": "Security section",
  "blurb": "SSO, audit logs and data residency explained plainly."
 },
 {
  "title": "Migration guide",
  "blurb": "Import from chat and docs tools in an afternoon."
 }
];
export const packages = [
 {
  "name": "Starter",
  "price": 9,
  "includes": [
   "Up to 20 seats",
   "Async standups",
   "Living docs"
  ]
 },
 {
  "name": "Growth",
  "price": 16,
  "includes": [
   "Unlimited seats",
   "Automations",
   "AI meeting notes"
  ]
 },
 {
  "name": "Enterprise",
  "price": 29,
  "includes": [
   "SSO + audit logs",
   "Data residency",
   "Dedicated support"
  ]
 }
];
export const faqs = [
 {
  "q": "How long does migration take?",
  "a": "Most teams import chat history and docs in under a day."
 },
 {
  "q": "How do I rebrand OrbitDesk?",
  "a": "Product name, modules and pricing live in src/data.ts."
 },
 {
  "q": "Is there a free trial?",
  "a": "The demo flow can be wired to your trial provisioning."
 },
 {
  "q": "Where is data hosted?",
  "a": "Region options are listed in the security section."
 },
 {
  "q": "Can pricing be per seat or flat?",
  "a": "The calculator supports both models via data settings."
 }
];
