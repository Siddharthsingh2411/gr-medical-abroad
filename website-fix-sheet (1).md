# GR Medical Abroad – Website Fix Sheet

Apply these edits to the **live** `index.html` and `transfer-cases.html`. Each row is: where it is, what it says now, and what to use instead. This is general guidance, not legal advice. Have a lawyer review Terms and Privacy before you rely on them.

## A. Homepage (index.html)

| # | Where | Now says | Replace with |
|---|---|---|---|
| 1 | Hero stats | 1000+ Students Guided / 50+ Partner Universities / 15+ Countries | Doctor-led counselling / Written fee breakdowns / Case-by-case NMC checks (use real figures only once you can prove them) |
| 2 | Top banner | "No Agent Commissions" | "Direct Doctor Advice, Written Fee Breakdowns". Keep "no commissions" only if you receive nothing from any university or partner. |
| 3 | University carousel heading | "100% NMC, WHO & WFME compliance" | "Universities we evaluate with students. Recognition is verified case by case; always confirm on nmc.org.in and the university's own site." |
| 4 | Carousel tags | NMC Approved, NMC Compliant, NMC/WHO/WFME, QS 400, QS Top 200, ECFMG, JCI Hospital, High Pass Rate, Top Ranked | Remove every tag you cannot source. NMC does not "approve" foreign universities. |
| 5 | Why Choose Us | "100% NMC compliance" | "case-by-case verification against current NMC rules" |
| 6 | High Visa Success card | "Proven track record of flawless visa approvals" | "Visa Guidance: help with documents, appointments and interview preparation. Visa decisions rest with embassies." |
| 7 | Trusted Partnerships card | "Direct tie-ups with top universities without intermediaries" | "University liaison: we help you apply and communicate with universities. Ask us which universities we have formal arrangements with." (Edit only if no formal tie-ups exist.) |
| 8 | Country cards | "NMC Status: Fully Compliant" (x3), "5-year NMC compliant", "High FMGE Success" | "NMC: verified per university and batch". Delete "High FMGE Success". |
| 9 | Calculator intro | "Every recommendation is verified against current NMC Gazette rules" | "We check each option against current NMC rules before you decide." |
| 10 | NEET filter | "Qualified (135+ marks)" | "Qualified (cut-off changes every year; check NTA)" |
| 11 | Fee ranges | Est. 6-Yr Total figures | Add under the cards: "Indicative estimates as of [month year]. Always confirm in a written quote from the university." |
| 12 | Clinical Leadership text | "Why 90% of study abroad agents give bad advice..." | "Questions to ask any counsellor: Who is advising me? Who pays them? What is my total cost in writing? Is this programme acceptable under current NMC rules for my batch?" |
| 13 | "GR Medical vs. Education Agents" table | Whole table, including "Strict written guarantee of NMC Gazette compliance" | Delete the table, or replace with a "Questions to ask any counsellor" list. Never "guarantee" compliance. |
| 14 | NMC bullet | "12-month internship in the same hospital" | "12-month internship in the same institution" |
| 15 | Student Stories | Three named testimonials and avatars | Delete unless each is a real student who gave written consent. Use: "Student stories coming soon. We publish only with written consent." |
| 16 | Blog cards | Dated posts linking to #calculator and the partners page | Delete until real articles exist. |
| 17 | FAQ: NEET | "...or within the validity period of 3 years for overseas admission" | Delete that clause. Say: "NEET-UG qualification is required as per NMC rules for your year of admission. Confirm current rules on nmc.org.in." |
| 18 | FAQ: NMC requirements | "Clearance of the National Exit Test (NExT) upon returning to India" | "Passing the screening test required by NMC (currently FMGE; NExT once it comes into force), followed by a supervised internship in India" |
| 19 | FAQ: fees | "Our counselling charges are strictly fixed and transparently billed" | State your fee, or: "Your first consultation is free. Any counselling fee is shared in writing before you commit." |
| 20 | Footer | Privacy Policy and Terms both link to contact.html | Link Privacy to `/privacy.html`. Hide Terms until a lawyer-reviewed version exists. |
| 21 | Newsletter box | No consent text | Add: "By subscribing you agree to receive updates. Unsubscribe any time. See our Privacy Policy." |
| 22 | Uzbekistan and Philippines cards | "Top-Ranked Universities, Direct Flights" | Soften to factual descriptions you can source, and give them their own pages instead of linking to #calculator. |

## B. Transfer page (transfer-cases.html)

| # | Where | Now says | Replace with |
|---|---|---|---|
| 1 | Title, H1 and nav subtitle | "Safe, NMC-Compliant University Transfers" | "MBBS Transfer Cases: Eligibility Review First" |
| 2 | Meta description | "NMC-compliant ... without losing academic years" | "Physician-led review of overseas MBBS transfers: NMC eligibility check, credit evaluation and options in writing. No outcome is guaranteed." |
| 3 | Intro paragraph | "arranges credit-equivalent transfers ... without losing academic years" | "reviews your transcripts, checks which NMC rules apply to you, and explains your options and risks. Some students cannot transfer without affecting their NMC eligibility." |
| 4 | Advisory bullet | "or officially recognized inter-university credit transfers within approved regulatory boundaries" | Delete. Add: "NMC has stated that transfer is not allowed for students covered by FMGL 2021. Students covered by the older 2002 regulations, and certain Ukraine-affected students under one-time NMC schemes, are treated differently. Verify on nmc.org.in." |
| 5 | "Hundreds of students... situations we resolve at our clinic" | | "situations students tell us about" |
| 6 | Destinations heading | "Accredited Destinations Open to Credit Transfers" | "Destinations we can evaluate for your case" |
| 7 | Destination cards | "NMC compliant", "Smooth ECTS Credit Matching", "Rapid Admission Letters", "Affordable Tuition (₹3.5L/yr)" | Remove claims you cannot source. |
| 8 | Workflow step 2 | "confirm that your proposed transfer strictly adheres" | "assesses how NMC rules apply to your batch and proposed transfer" |
| 9 | FAQ: lose semesters | "zero year loss" | "Credit recognition is decided by the receiving university. Some subjects or semesters may need to be repeated." |
| 10 | FAQ: uncooperative university | "legal strategies", "avoid document extortion" | "We explain your options. We are not a law firm; consult a lawyer for legal disputes." |
| 11 | FAQ: Ukraine | "guarantee compliance" | "NMC issued one-time academic mobility schemes for eligible Ukraine-returned students. Eligibility depends on dates and year of study, and we review each case." |
| 12 | Closing CTA | "meets 100% of NMC Gazette rules" | "Check how NMC rules apply to your case before you transfer." |
| 13 | Form | No consent line | Add the consent checkbox and a link to `/privacy.html`. |
| 14 | Documents note | None | Add: "Send passport and transcripts only to the official email or WhatsApp on this site. Never post them publicly." |

## C. Technical

- Set `og:image` to the full URL, for example `https://grmedicalabroad.com/logo.png`.
- Add a 301 redirect from `www.grmedicalabroad.com` to the main address (or the reverse), so there is one official site.
- Make internal links relative (`/transfer-cases.html`) so they work on either address.
- Resubmit the sitemap in Google Search Console after the changes.

## D. Before launch, confirm in writing

1. Do you or the business receive any fee or commission from any university or partner?
2. Are there signed agreements with the universities you call partners?
3. Is your employer comfortable with the seven-hospital network being named on a commercial site?
4. Is +91 11 4166 5566 your own number?
