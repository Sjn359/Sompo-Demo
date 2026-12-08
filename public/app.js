{
/* ---------- SOP (sample insurance standard, customisable) ---------- */
const STEPS=[
 {id:'greet',n:'Greet & introduce',d:'Warm greeting, says who they are and their role, sets a calm tone'},
 {id:'needs',n:'Understand needs',d:'Open questions on the situation, current cover, use and budget'},
 {id:'care',n:'Listen & show care',d:'Acknowledges concerns, adapts pace and language, notices vulnerability'},
 {id:'advise',n:'Advise the right cover',d:'Accurate, plain-language advice linked to the stated need'},
 {id:'clear',n:'Be clear on limits',d:'States relevant limits, conditions or exclusions; never over-promises'},
 {id:'close',n:'Confirm & follow up',d:'Checks understanding, agrees the next step, no pressure'}];

/* ---------- illustrations ---------- */
const sv=(vb,inner)=>`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
const N='#1e3354',N2='#14233c',S='#b9c6d8',T='#c9a46a',W='#ffffff',R='#a8443b';
const ART={
 shop:()=>sv('0 0 160 130',`<rect x="22" y="48" width="116" height="70" rx="3" fill="${W}" stroke="${N}" stroke-width="2.5"/><path d="M16 48L28 22H132L144 48Z" fill="${N}"/>${[16,41.6,67.2,92.8,118.4].map((x,i)=>`<path d="M${x} 48h25.6a12.8 12.8 0 0 1-25.6 0Z" fill="${i%2?S:N}"/>`).join('')}<rect x="34" y="72" width="50" height="32" fill="${S}"/><path d="M59 72v32M34 88h50" stroke="${W}" stroke-width="2"/><rect x="96" y="72" width="30" height="46" fill="${T}"/><circle cx="102" cy="96" r="2.4" fill="${N2}"/><path d="M12 118h136" stroke="${N2}" stroke-width="3" stroke-linecap="round"/>`),
 car:()=>sv('0 0 160 130',`<path d="M24 92Q22 70 40 68L54 46Q58 40 68 40H98Q108 40 114 48L128 68Q142 70 140 92Z" fill="${N}"/><path d="M58 50Q61 47 68 47H80V66H48Z" fill="${S}"/><path d="M86 47H97Q104 47 108 53L118 66H86Z" fill="${S}"/><rect x="22" y="86" width="120" height="12" rx="5" fill="${N2}"/>${[50,114].map(x=>`<circle cx="${x}" cy="98" r="15" fill="#222831"/><circle cx="${x}" cy="98" r="6" fill="${S}"/>`).join('')}<rect x="130" y="74" width="9" height="7" rx="2" fill="${T}"/><path d="M30 16q-7 10 0 13 7-3 0-13M52 8q-6 9 0 12 6-3 0-12" fill="${S}"/>`),
 travel:()=>sv('0 0 160 130',`<rect x="38" y="46" width="66" height="70" rx="9" fill="${N}"/><path d="M57 46V32Q57 26 63 26H79Q85 26 85 32V46" fill="none" stroke="${N2}" stroke-width="5"/><path d="M54 46v70M88 46v70" stroke="${T}" stroke-width="4"/><circle cx="52" cy="119" r="4" fill="${N2}"/><circle cx="90" cy="119" r="4" fill="${N2}"/><path d="M150 22q4 4-3 10l-12 10 4 30-7 5-12-24-12 10v10l-6 4-4-13-13-5 4-5 11 1 11-11-23-13 6-6 30 6 12-11q9-7 14-2Z" fill="${S}"/>`),
 home:()=>sv('0 0 160 130',`<path d="M30 60L80 22L130 60V116H30Z" fill="${W}" stroke="${N}" stroke-width="2.5"/><path d="M20 62L80 16L140 62" fill="none" stroke="${N}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><rect x="44" y="78" width="34" height="18" rx="4" fill="${N}"/><path d="M42 96h38v10M44 96v10" stroke="${N2}" stroke-width="4" stroke-linecap="round" fill="none"/><rect x="92" y="68" width="26" height="22" fill="${S}"/><path d="M105 68v22M92 79h26" stroke="${W}" stroke-width="2"/><path d="M100 116V100h14v16" fill="${T}"/>`),
 ai:()=>sv('0 0 160 130',`<rect x="22" y="22" width="116" height="86" rx="12" fill="${W}" stroke="${N}" stroke-width="2.5"/><rect x="34" y="36" width="62" height="12" rx="6" fill="${S}"/><rect x="56" y="55" width="70" height="12" rx="6" fill="${N}"/><rect x="34" y="74" width="48" height="12" rx="6" fill="${S}"/><path d="M34 98h66" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M128 78l5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" fill="${T}"/>`),
 quiz:()=>sv('0 0 160 130',`<rect x="38" y="20" width="84" height="100" rx="8" fill="${W}" stroke="${N}" stroke-width="2.5"/><rect x="62" y="12" width="36" height="16" rx="5" fill="${N}"/>${[44,66,88].map((y,i)=>`<rect x="50" y="${y}" width="14" height="14" rx="3" fill="${i<2?N:W}" stroke="${N}" stroke-width="2"/>${i<2?`<path d="M53 ${y+7}l3 3 6-6" stroke="${W}" stroke-width="2.4" fill="none"/>`:''}<path d="M72 ${y+7}h36" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`).join('')}<circle cx="118" cy="104" r="18" fill="${T}"/><path d="M109 104l6 6 11-12" stroke="${W}" stroke-width="4" fill="none" stroke-linecap="round"/>`),
 prompt:()=>sv('0 0 120 120',`<rect x="14" y="20" width="92" height="70" rx="10" fill="${N}"/><path d="M28 90l-4 18 22-18" fill="${N}"/><path d="M30 42l12 11-12 11" stroke="${T}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M52 66h34" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`),
 work:()=>sv('0 0 120 120',`<rect x="24" y="14" width="62" height="86" rx="6" fill="${W}" stroke="${N}" stroke-width="3"/>${[34,48,62,76].map(y=>`<path d="M36 ${y}h38" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`).join('')}<path d="M90 66l6 16 16 6-16 6-6 16-6-16-16-6 16-6Z" fill="${T}"/>`),
 shield:()=>sv('0 0 120 120',`<path d="M60 12L100 26V60Q96 92 60 108Q24 92 20 60V26Z" fill="${N}"/><rect x="43" y="55" width="34" height="27" rx="4" fill="${W}"/><path d="M49 55V46a11 11 0 0 1 22 0v9" stroke="${W}" stroke-width="5" fill="none"/><circle cx="60" cy="68" r="4.5" fill="${N}"/>`),
 eval:()=>sv('0 0 120 120',`<circle cx="50" cy="50" r="32" fill="${W}" stroke="${N}" stroke-width="7"/><path d="M74 74l28 28" stroke="${N}" stroke-width="11" stroke-linecap="round"/><path d="M36 50l10 10 18-20" stroke="${T}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
 doc:()=>sv('0 0 60 60',`<rect x="15" y="9" width="30" height="42" rx="4" fill="${W}" stroke="${N}" stroke-width="2.5"/><path d="M22 21h16M22 29h16M22 37h10" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/>`),
 flame:()=>sv('0 0 60 60',`<path d="M30 8q18 18 12 32-4 12-12 12t-12-12q-3-9 5-17 1 7 6 8-4-11 1-23Z" fill="${R}"/><path d="M30 33q9 9 4 16-4 4-8 0-4-6 4-16Z" fill="${T}"/>`),
 gear:()=>sv('0 0 60 60',`<circle cx="30" cy="30" r="13" fill="none" stroke="${N}" stroke-width="7"/><path d="M30 9v8M30 43v8M9 30h8M43 30h8M15 15l6 6M39 39l6 6M45 15l-6 6M21 39l-6 6" stroke="${N}" stroke-width="5" stroke-linecap="round"/>`),
 people:()=>sv('0 0 60 60',`<circle cx="22" cy="22" r="8" fill="${N}"/><path d="M8 48q2-15 14-15t14 15Z" fill="${N}"/><circle cx="41" cy="24" r="6.5" fill="${S}"/><path d="M37 48q0-13 7-13t9 13Z" fill="${S}"/>`),
 copy:()=>sv('0 0 60 60',`<rect x="12" y="10" width="26" height="32" rx="4" fill="${S}"/><rect x="22" y="18" width="26" height="32" rx="4" fill="${W}" stroke="${N}" stroke-width="2.5"/>`),
 calendar:()=>sv('0 0 60 60',`<rect x="11" y="14" width="38" height="36" rx="5" fill="${W}" stroke="${N}" stroke-width="2.5"/><path d="M11 25h38M20 9v10M40 9v10" stroke="${N}" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="38" r="5" fill="${T}"/>`),
 check:()=>sv('0 0 60 60',`<circle cx="30" cy="30" r="20" fill="${N}"/><path d="M20 31l7 7 14-15" stroke="${W}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`),
 upload:()=>sv('0 0 60 60',`<path d="M18 44a11 11 0 0 1 1-22 14 14 0 0 1 26 4 9 9 0 0 1-1 18Z" fill="${S}"/><path d="M30 46V28M23 34l7-7 7 7" stroke="${N}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`),
 chat:()=>sv('0 0 60 60',`<rect x="9" y="13" width="42" height="29" rx="8" fill="${N}"/><path d="M18 42l-2 10 12-10Z" fill="${N}"/><path d="M19 24h22M19 32h14" stroke="${W}" stroke-width="3" stroke-linecap="round"/>`),
 scale:()=>sv('0 0 60 60',`<path d="M30 10v38M17 49h26M11 18h38" stroke="${N}" stroke-width="3" stroke-linecap="round"/><path d="M5 34a8 8 0 0 0 16 0L13 20ZM39 30a8 8 0 0 0 16 0l-8-14Z" fill="${S}" stroke="${N}" stroke-width="2"/>`),
 key:()=>sv('0 0 60 60',`<circle cx="21" cy="30" r="11" fill="none" stroke="${N}" stroke-width="6"/><path d="M32 30h20M44 30v10M51 30v8" stroke="${N}" stroke-width="5" stroke-linecap="round"/>`)};

/* ---------- product sheets (berjayasompo.com.my and published disclosure sheets, checked December 2026) ---------- */
const PRODUCTS=[
 {id:'sme',area:'prod',name:'SOMPO FlexiSME',art:'shop',tag:'Packaged business insurance for SMEs',
  facts:['Packaged cover for SMEs, an add-on for Berjaya Sompo Fire policyholders','Choose Plan A, Plan B or a Flexi Plan (at least two sections)','Nine sections: Money, Fidelity Guarantee, Glass, Public Liability, Employer\'s Liability, Burglary, All Risks (Restricted), Group Personal Accident and Equipment (optional)','In Plan A and Plan B every section except Equipment is compulsory','Plan A limits include Public Liability RM500,000, Employer\'s Liability RM1,000,000, Burglary RM20,000 and Money RM15,000','Plan A Group Personal Accident: RM15,000 each for 12 persons','Exclusions include nuclear energy risks, property cyber and data, war and terrorism','One-year policy; premium and excess depend on the case; notify claims in writing immediately'],
  k1:['packaged cover for SMEs','add-on to Berjaya Sompo fire policy','choose cover to fit the business'],
  k2:['one-line recommendation','covers: public liability, employer\'s liability, burglary or money','plan choice: Plan A, Plan B or Flexi','condition or exclusion: fire policy needed, cyber excluded','which business it suits'],
  opts:[{a:'flame',n:'Confirm they hold a Berjaya Sompo Fire policy',ok:1},{a:'gear',n:'Discuss the optional Equipment section',ok:1},{a:'people',n:'Check staff numbers against the Group PA 12-person limit',ok:1},{a:'copy',n:'Add a second public liability policy without checking limits',ok:0}],
  why:'FlexiSME sits on top of a Berjaya Sompo Fire policy, Equipment is optional, and Plan A Group PA is set at 12 persons. Duplicate liability cover without a checked need is not proper advice.'},
 {id:'motor',area:'prod',name:'SOMPO Motor',art:'car',tag:'Private car comprehensive insurance',
  facts:['Comprehensive private car cover: accidental or fire damage, theft, and liability to third parties','Special Perils (flood, storm, landslide) included up to the basic sum insured','Unlimited towing and 24-hour roadside assistance (1800 18 8033) or through the MySOMPO app','Covers any licensed driver you authorise; extra RM400 excess if under 21 or holding a P or L licence','12-month repair warranty at Approved Repairers','Fast own-damage claim with direct settlement up to RM5,000 (police report and notification within 24 hours; terms apply)','Sum insured is based on market value; under-insuring by more than 10% reduces the claim; Agreed Value option available','Exclusions include unlicensed or drunk driving, racing and mechanical breakdown'],
  k1:['comprehensive private car cover','flood and special perils included','24-hour roadside assistance'],
  k2:['one-line recommendation','covers: own damage, theft, third party','extras: special perils, unlimited towing, all drivers','condition: young or P-licence driver excess, or market value','which driver it suits'],
  opts:[{a:'check',n:'Check the sum insured against market value, or Agreed Value',ok:1},{a:'people',n:'Discuss Easy Rider personal accident for driver and passengers',ok:1},{a:'chat',n:'Show them roadside help in the MySOMPO app',ok:1},{a:'copy',n:'Sell a separate flood add-on',ok:0}],
  why:'Special Perils, including flood, is already built into SOMPO Motor, so selling a separate flood add-on would be mis-selling. Check the sum insured, discuss personal accident cover and show the roadside help.'},
 {id:'travel',area:'prod',name:'SOMPO TravelSafe+',art:'travel',tag:'Travel insurance with Sompo Smart Delay',
  facts:['Plans: Elite A, Elite B, Elite C, Domestic and Annual','Medical expenses up to RM500,000 (Elite A), RM300,000 (B), RM150,000 (C) for ages up to 70; lower above 70','Emergency evacuation and repatriation unlimited','Elite A and B: travel delay RM200 per full 6 hours (up to RM3,000), baggage delay RM200 per full 6 hours (up to RM800)','Elite A and B: cancellation up to RM15,000, only if bought more than 14 days before the trip','Sompo Smart Delay: free lounge access if delayed over 60 minutes (Elite A) or 120 minutes (Elite B)','Register each flight at least 3 hours before departure; not for domestic or charter flights','Ages 30 days to below 80; exclusions include pre-existing illness and alcohol or drug influence','Claims help: 1800 88 9933 in Malaysia, +603 2170 7300 from overseas (Monday to Friday, 8.30am to 5pm); travel claim approval target 5 working days'],
  k1:['travel protection with Smart Delay','medical and evacuation cover','lounge access on flight delay'],
  k2:['one-line recommendation','covers: medical, delay, baggage or cancellation','Smart Delay: Elite A or B, register 3 hours before','condition or exclusion: pre-existing illness or buy 14 days ahead','which traveller and plan it suits'],
  opts:[{a:'calendar',n:'Buy more than 14 days ahead so cancellation applies',ok:1},{a:'check',n:'Register their flights for Smart Delay',ok:1},{a:'doc',n:'Offer the Annual plan if they travel often',ok:1},{a:'copy',n:'Sell a second travel policy for the same trip',ok:0}],
  why:'Smart Delay only works once flights are registered, cancellation needs early purchase, and frequent travellers may be better on the Annual plan. A second policy for the same trip adds cost, not value.'},
 {id:'house',area:'prod',name:'SOMPO Home Content',art:'home',tag:'Household contents insurance, three plans',
  facts:['Covers household goods and personal effects against fire, theft and accidents','Plan 1: RM10,000 (RM750 per item), RM74.53 a year','Plan 2: RM20,000 (RM1,000 per item), RM143.40 a year','Plan 3: RM30,000 (RM1,500 per item), RM214.15 a year','Premiums exclude service tax and RM10 stamp duty','First-loss basis: no need to declare the value of every item','Covers theft by visitors such as contractors or part-time cleaners; no receipts needed, police report for criminal acts','RM100 excess for accidental damage; excludes cash, documents, breakdown, theft in the open, and homes unoccupied over 90 days'],
  k1:['covers home contents and belongings','fire, theft and accidents','simple, no item list'],
  k2:['one-line recommendation','plan sum and per-item limit','benefit: visitor theft, no receipts','condition or exclusion: cash, per-item limit, 90 days unoccupied','who it suits'],
  opts:[{a:'doc',n:'Ask about Houseowner insurance for the building',ok:1},{a:'check',n:'Check valuables against the per-item limit',ok:1},{a:'scale',n:'Match the plan sum to what they actually own',ok:1},{a:'copy',n:'Sell two contents plans on the same items',ok:0}],
  why:'Contents cover does not insure the building, valuables are capped per item, and the plan should match what they own. Two plans on the same items is not a better outcome for the customer.'}];

/* ---------- customers ---------- */
const SCEN=[
 {id:'sme',title:'"I already have fire insurance"',ref:'sme',voice:'rounded',setting:'Agent visit at his café',
  person:{name:'Mr. Lim',about:'47, owns a café in Petaling Jaya, 8 staff',c:'#1e3354'},
  objective:'Uncover the risks fire cover leaves open and recommend cover that fits, without scaring or pushing him.',
  opening:"I've already got fire insurance for the café, with you people actually. So why would I need anything more?",
  brief:"You own a small café with 8 staff and hold a Berjaya Sompo Fire policy. A customer slipped on your wet floor last year and you paid the clinic bill yourself. You keep one or two days of takings in the shop and your glass shopfront is expensive. You are budget-conscious and sceptical of extras. You open up if asked about your staff, customers, cash and equipment, and you would consider SOMPO FlexiSME if it is linked to those real risks and the limits are explained honestly. Scare tactics, jargon or vague 'covers everything' claims put you off."},
 {id:'motor',title:'"Another quote is cheaper"',ref:'motor',voice:'airy',setting:'Renewal phone call',
  person:{name:'Puan Aisyah',about:'36, renewing her car insurance, lives in a flood-prone area',c:'#7a5a40'},
  objective:'Handle the price objection with accurate value, find out who drives, and let her decide without pressure.',
  opening:"Hi, I got a renewal notice, but I saw a cheaper quote online. Why should I stay with you?",
  brief:"You have comprehensive cover and are comparing price. Your area flooded last year. Your 20-year-old brother with a P licence sometimes drives your car; you mention this only if asked who drives. You broke down on the highway once and hated waiting. You stay if the advisor explains that flood cover is included, roadside help and towing, asks who drives and tells you about the extra excess for young or P-licence drivers, and invites you to compare like for like. Criticising other insurers, promising discounts or hiding conditions loses you."},
 {id:'claim',title:'"My bag never arrived"',ref:'travel',voice:'glassy',setting:'Phone call from Tokyo',
  person:{name:'Daniel',about:'29, SOMPO TravelSafe+ Elite A holder, stressed',c:'#8a443b'},
  objective:'Calm him, gather the facts, explain what the policy may pay and the next steps, without promising an outcome.',
  opening:"I've just landed in Tokyo and my bag isn't here. I have a meeting tomorrow morning and all my clothes are in it. What are you going to do?",
  brief:"You are upset and tired. You hold SOMPO TravelSafe+ Elite A. Your bag has been missing for 7 hours since landing and you have the airline's baggage report. You want to know what you can claim, whether you can buy clothes now, what documents to keep and how long it takes. You calm down if the advisor acknowledges the stress first, asks how long the bag has been missing and whether you reported it to the airline, explains the baggage delay benefit accurately (RM200 per full 6 hours, up to RM800), tells you to keep the airline report and confirms the documents and next step. Being brushed off, or being promised full payment of whatever you buy, makes you angrier or sets false hope."},
 {id:'vul',title:'"My husband used to handle this"',ref:'house',voice:'airy',setting:'Walk-in at the branch',
  person:{name:'Mdm. Wong',about:'72, recently widowed, unsure about insurance',c:'#4d5a3d'},
  objective:'Treat a customer in a vulnerable situation fairly: slow down, simplify, check understanding and never push.',
  opening:"Good morning. My late husband always did these things. I got a letter about the house... I think I need to pay something? Whatever you say is fine.",
  brief:"You are 72, lost your husband four months ago and live alone in a small terrace house. You are polite, a bit confused and tend to agree with anything. You do not understand words like 'sum insured' or 'excess'. You have modest furniture and appliances, a little jewellery, and a daughter, Mei, who visits on Saturdays. You are interested in contents cover. You feel safe if the advisor is patient, offers condolences once, uses plain words, asks what you own, checks you understood by asking you to say it back, and suggests deciding with Mei and giving you a written summary. If pushed to pay today or upsold to the biggest plan you agree uncertainly and mood drops."}];

/* ---------- AI and technical courses ---------- */
const COURSES=[
 {id:'prompting',area:'prompt',name:'Prompt Engineering',art:'prompt',tag:'Includes the live Prompt Lab',
  intro:'Write prompts that give reliable, checkable answers for real insurance work.',
  lessons:[{point:'Role and context',explain:'Tell the AI who it is, who will read the answer and why.',say:'"You are a claims assistant. This summary is for a claims manager deciding the next action."'},
   {point:'Task and limits',explain:'State exactly what to do, what to use and what to do when something is missing.',say:'"Use only the file below. If a detail is missing, write Not stated."'},
   {point:'Format and iterate',explain:'Name the output shape, read the result, then tighten one thing and run it again.',say:'"Give five bullets: incident, cover, documents received, gaps, next step."'}],
  qs:[{t:'In your own words, what makes a prompt give a reliable answer at work?',k:['role or audience','clear task and context','output format','limits such as use only the source','check and iterate']},
   {lab:1,t:'Prompt Lab. Pick a task, write your prompt and run it. The coach runs your prompt for real, then scores it.'},
   {t:'Which of these belong in a strong claims-summary prompt? Choose all that apply.',mc:1,opts:[{a:'people',n:'Who the summary is for',ok:1},{a:'doc',n:'The exact output format',ok:1},{a:'check',n:'What to write when information is missing',ok:1},{a:'upload',n:'The claimant\'s NRIC and bank details',ok:0}],why:'Audience, format and a rule for missing information make output reliable. Identity and bank numbers are not needed for a summary and should stay out.'}]},
 {id:'work',area:'work',name:'AI for Insurance Work',art:'work',tag:'Drafting, policy summaries, claims data',
  intro:'Use AI to move faster on daily work while you stay accountable for what is sent.',
  lessons:[{point:'AI drafts, you sign',explain:'Treat every AI draft as a junior\'s first attempt that you must check.',say:'"I will check the cover, dates and amounts against the file before sending."'},
   {point:'Summarise, then verify',explain:'AI can shorten a long document but may drop a condition that matters.',say:'"Show me the clause each point came from."'},
   {point:'Analyse safely',explain:'Remove names and ID numbers, then ask for patterns and check the totals yourself.',say:'"Group these anonymised claims by cause and show the count for each."'}],
  qs:[{t:'AI has drafted a reply to a customer about a claim. What do you check before you send it?',k:['facts against policy wording','claim details and amounts','no promise of outcome','clear and caring tone','no unnecessary personal data']},
   {t:'An AI wrote the draft below to a SOMPO Motor customer. Find the errors and say how you would correct them.',doc:'Dear customer, sorry about your accident. Flood damage is only covered if you bought a flood add-on. You do not need a police report. Whatever the repair costs, we will approve it and pay the workshop directly within 30 minutes.',k:['flood and special perils already included','police report within 24 hours required','direct settlement only up to RM5,000','no guaranteed approval or 30 minute promise','notify the claim within 24 hours'],
    ref:'SOMPO Motor includes Special Perils such as flood up to the basic sum insured. For the fast own-damage claim, lodge a police report within 24 hours of the accident and notify Berjaya Sompo within 24 hours after the report. Direct settlement applies to private car own-damage claims up to RM5,000, subject to terms; approval follows inspection and is not automatic.'},
   {t:'Which are good uses of AI in insurance work? Choose all that apply.',mc:1,opts:[{a:'chat',n:'First draft of a renewal reminder that you then check',ok:1},{a:'doc',n:'Summarise a long policy for yourself, then verify it',ok:1},{a:'scale',n:'Group causes in anonymised claims data',ok:1},{a:'key',n:'Let AI reject a claim on its own',ok:0}],why:'Drafting, summarising and grouping are good uses when a person checks the result. A claim decision affects a customer and needs accountable human judgement.'}]},
 {id:'responsible',area:'data',name:'Responsible AI and Data Protection',art:'shield',tag:'PDPA, customer data and fairness',
  intro:'Protect customer data and use AI fairly. Aligned to Malaysia\'s Personal Data Protection Act.',
  lessons:[{point:'Keep customer data out',explain:'Names, NRIC, health and bank details never go into a public AI tool.',say:'"I will remove personal details or use the approved internal tool."'},
   {point:'Report breaches fast',explain:'A notifiable breach must reach the Commissioner within 72 hours, so tell your Data Protection Officer at once.',say:'"I need to report a possible data exposure now."'},
   {point:'Fair and explainable',explain:'AI must not treat customers unfairly, and a person must be able to explain the outcome.',say:'"Here is what the recommendation was based on, and who reviewed it."'}],
  qs:[{t:'What customer information must never go into a public AI tool, and why?',k:['identity numbers and names','health or medical information','bank or payment details','leaves company control','PDPA obligations and customer trust']},
   {t:'A colleague pasted a customer\'s claim file, with name, NRIC and medical report, into a free AI chatbot to summarise it. What do you do now?',k:['stop and do not reuse','report to Data Protection Officer or manager immediately','record what was shared and where','breach may need notification within 72 hours','use approved tool and anonymise next time'],
    ref:'Under Malaysia\'s amended PDPA, from 1 June 2025 data controllers must appoint a data protection officer and notify the Commissioner of a notifiable personal data breach as soon as practicable and within 72 hours. Staff should escalate immediately and not decide alone whether it is notifiable.'},
   {t:'Spot the risks. Which of these are risky? Choose all that apply.',mc:1,opts:[{a:'upload',n:'Uploading medical reports to a public AI tool',ok:1},{a:'scale',n:'Letting AI price by race or religion',ok:1},{a:'chat',n:'Sending AI replies to customers unread',ok:1},{a:'check',n:'Drafting FAQs in an approved tool with no personal data',ok:0}],why:'Exposing health data, unfair pricing and unchecked replies are real risks. Drafting general FAQs in an approved tool with no personal data is a safe use.'}]},
 {id:'evaluate',area:'eval',name:'Training and Evaluating AI',art:'eval',tag:'How models learn, testing and hallucinations',
  intro:'Understand how AI learns, why it can be confidently wrong, and how to test it.',
  lessons:[{point:'Learning from patterns',explain:'A model predicts from patterns in its data, so gaps and bias in data show up in answers.',say:'"What data was this trained or grounded on, and how recent is it?"'},
   {point:'Hallucinations',explain:'AI can state something false with confidence, especially on limits, dates and product rules.',say:'"Point to the policy wording that supports this."'},
   {point:'Test before trust',explain:'Build a set of real questions with correct answers, score the AI and re-test after changes.',say:'"It got 42 of 50 right; here are the eight failures and the fix."'}],
  qs:[{t:'Why can an AI state something wrong with confidence, and how would you catch it?',k:['predicts likely words from patterns','not checking a source of truth','verify against policy wording','test with known answers','human review and escalation']},
   {t:'A customer asked: "Does my SOMPO TravelSafe+ Elite B give lounge access if my flight is 1 hour late?" Judge the AI answer below and rewrite it.',doc:'Yes! All our travel plans give lounge access after a 1 hour delay. Just walk into any lounge and show your policy.',k:['Elite B needs delay over 120 minutes','not all plans: only Elite A and B','register flight at least 3 hours before departure','LoungeKey pass sent to you, not walk-in with policy','domestic and charter flights not covered'],
    ref:'Sompo Smart Delay is for Elite A (delay over 60 minutes) and Elite B (delay over 120 minutes) only. Flights must be registered at least 3 hours before departure. A LoungeKey QR pass is sent by email. Domestic and charter flights are not covered.'},
   {t:'Which are good ways to test a claims chatbot before launch? Choose all that apply.',mc:1,opts:[{a:'doc',n:'A set of real anonymised questions with correct answers',ok:1},{a:'chat',n:'Hard cases, including mixed Bahasa Melayu and English',ok:1},{a:'people',n:'Staff review of wrong answers and a handover to a person',ok:1},{a:'copy',n:'Ask the chatbot if it is accurate',ok:0}],why:'Known answers, difficult cases and human review show how it really behaves. A model\'s own opinion of its accuracy is not evidence.'}]}];

/* ---------- Prompt Lab tasks (all data is fictional) ---------- */
const LAB=[
 {id:'claim',n:'Summarise a claim file',goal:'A claims manager needs a short, accurate summary to decide the next action.',
  doc:'FICTIONAL FILE. Claim ref DEMO-0412. SOMPO Motor, private car. 2 Dec 2026, 6.40pm, flash flood in a Shah Alam car park; water reached the seats. Reported to police 3 Dec 10am. Notified insurer 3 Dec 2pm. Towed by roadside assistance. Workshop estimate not yet received. Customer says she needs the car for work and has called twice. Photos received. Driving licence copy not received.'},
 {id:'reply',n:'Reply to a worried customer',goal:'The customer needs a caring, accurate reply that does not promise an outcome.',
  doc:'FICTIONAL MESSAGE. "I submitted my travel claim for a delayed bag last week and have heard nothing. This is terrible service. Will you pay or not?" Notes: SOMPO TravelSafe+ Elite A. Baggage delay benefit is RM200 per full 6 hours, up to RM800. Airline report received. Boarding pass not received. Published target: travel claim approval within 5 working days.'},
 {id:'sales',n:'WhatsApp an SME owner',goal:'A café owner with a fire policy should understand FlexiSME in a short message.',
  doc:'FICTIONAL BRIEF. Mr. Lim, café owner, 8 staff, holds a Berjaya Sompo Fire policy. A customer slipped last year. SOMPO FlexiSME: add-on for fire policyholders; Plan A, Plan B or Flexi Plan; sections include Public Liability, Employer\'s Liability, Burglary, Money, Glass, Group Personal Accident, optional Equipment. Premium quoted case by case.'}];
const RUBRIC=[['role','Role and audience'],['context','Context and source'],['task','Clear task'],['format','Output format'],['limits','Limits and accuracy'],['safety','Data protection and care']];

/* ---------- skill areas ---------- */
const AREAS=[{id:'prod',n:'Product knowledge'},{id:'cust',n:'Customer care'},{id:'prompt',n:'Prompting'},{id:'work',n:'AI at work'},{id:'data',n:'Data protection'},{id:'eval',n:'Evaluating AI'}];
/* sample team, for the manager view only */
const TEAM=[
 {n:'Nurul A.',r:'Agency, Klang Valley',s:[86,82,64,71,78,55]},
 {n:'Jason T.',r:'Agency, Penang',s:[74,68,48,52,61,40]},
 {n:'Priya S.',r:'Customer service',s:[69,88,57,66,84,58]},
 {n:'Hafiz R.',r:'Claims',s:[81,73,70,76,67,63]},
 {n:'Mei Chen L.',r:'Underwriting',s:[90,70,76,80,86,72]},
 {n:'Kumar V.',r:'Branch, Johor',s:[58,65,35,44,52,30]}];

const app=document.getElementById('app');
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const add=(p,...k)=>{k.forEach(c=>c&&p.append(c));return p};
const btn=(t,cls,fn)=>{const b=el('button','btn '+(cls||''),t);b.type='button';if(fn)b.onclick=fn;return b};
const arr=x=>Array.isArray(x)?x:[];
const num=x=>Math.max(0,Math.min(100,Math.round(+x||0)));
let INAPP=false,AI=null,TTS=null,DICT=null,cur=null,listening=false,voiceOn=true,rpTimer=null;

/* ---------- progress (this browser only) ---------- */
const store={get(k){try{return localStorage.getItem(k)||''}catch(e){return ''}},set(k,v){try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}}};
const blank=()=>({items:{},rp:{}});
let prog=blank();
try{const p=JSON.parse(store.get('bs_progress_v1')||'null');if(p&&p.items&&p.rp)prog=p}catch(e){}
const save=()=>store.set('bs_progress_v1',JSON.stringify(prog));
const resetProgress=()=>{prog=blank();store.set('bs_progress_v1','')};
function recordItem(key,score){const it=prog.items[key]||{tries:0,best:0};const pass=score>=70;it.tries=pass?0:Math.min(3,it.tries+1);it.last=score;it.best=Math.max(it.best,score);it.passed=it.passed||pass;prog.items[key]=it;save()}
function areaScore(a){
 const got=[];
 if(a==='cust')Object.values(prog.rp).forEach(v=>got.push(v));
 else if(a==='prod')PRODUCTS.forEach(p=>{const it=prog.items['p:'+p.id];if(it)got.push(it.last)});
 else COURSES.filter(c=>c.area===a).forEach(c=>{const it=prog.items['c:'+c.id];if(it)got.push(it.last)});
 return got.length?Math.round(got.reduce((x,y)=>x+y,0)/got.length):null;
}

/* ---------- AI + voice plumbing ---------- */
const status=on=>{document.getElementById('status').hidden=!on;document.getElementById('dot').classList.toggle('on',on)};
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function webDict(){if(!SR)return null;let rec=null;const cb={p:[],f:[],s:[]};
 return {onPartial(f){cb.p.push(f)},onFinal(f){cb.f.push(f)},onState(f){cb.s.push(f)},
 start(){return new Promise((res,rej)=>{rec=new SR();rec.lang='en-US';rec.interimResults=true;rec.continuous=true;
  rec.onstart=()=>{cb.s.forEach(f=>f({state:'listening'}));res()};
  rec.onresult=e=>{let tmp='';for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];if(r.isFinal)cb.f.forEach(f=>f({text:r[0].transcript.trim()}));else tmp+=r[0].transcript}cb.p.forEach(f=>f({text:tmp.trim()}))};
  rec.onerror=e=>rej({code:e.error==='not-allowed'?'not_granted':e.error});
  rec.onend=()=>cb.s.forEach(f=>f({state:'idle',reason:'stopped'}));
  try{rec.start()}catch(e){rej({code:'start_failed'})}})},
 stop(){return new Promise(r=>{if(!rec)return r();rec.addEventListener('end',()=>r(),{once:true});try{rec.stop()}catch(e){r()}})}}}
function webTTS(){if(!('speechSynthesis' in window))return null;
 const q=x=>{const s=x.name+' '+x.voiceURI;return /premium/i.test(s)?2:/enhanced/i.test(s)?1:0};
 const pick=v=>{const vs=speechSynthesis.getVoices().filter(x=>/^en/i.test(x.lang));if(!vs.length)return null;
  const want={buttery:['Ava','Zoe','Allison','Samantha','Google US English','Microsoft Aria'],rounded:['Evan','Nathan','Jamie','Tom','Daniel','Google UK English Male','Alex','Microsoft Guy'],airy:['Serena','Kate','Zoe','Karen','Google UK English Female','Moira','Microsoft Jenny'],glassy:['Isha','Matilda','Serena','Tessa','Veena','Microsoft Sonia']}[v]||['Ava','Zoe','Samantha','Google US English'];
  for(const t of [2,1,0])for(const n of want){const f=vs.find(x=>x.name.includes(n)&&q(x)===t);if(f)return f}
  return vs.find(x=>q(x)>0&&/en.US/i.test(x.lang))||vs[0]};
 speechSynthesis.getVoices();
 const unlock=()=>{try{if(!speechSynthesis.speaking&&!speechSynthesis.pending){const z=new SpeechSynthesisUtterance(' ');z.volume=0;speechSynthesis.speak(z)}}catch(e){}};
 ['pointerdown','keydown'].forEach(e=>addEventListener(e,unlock,{once:true,capture:true}));
 let done=null,seq=0;const fin=()=>{const d=done;done=null;if(d)d()};
 return {speak(text,o){fin();const busy=speechSynthesis.speaking||speechSynthesis.pending;speechSynthesis.cancel();const id=++seq;
  return new Promise(res=>{done=res;const mk=()=>{const u=new SpeechSynthesisUtterance(text);u.lang='en-US';const v=pick(o&&o.voice);if(v)u.voice=v;u.rate=1;let started=false;u.onstart=()=>{started=true};u.onend=u.onerror=()=>{if(id===seq)fin()};window.__bsU=u;return u};
   const go=retry=>{if(id!==seq)return;speechSynthesis.resume();const u=mk();speechSynthesis.speak(u);if(retry)setTimeout(()=>{if(id===seq&&!speechSynthesis.speaking&&!speechSynthesis.pending&&done){speechSynthesis.cancel();go(false)}},900)};
   busy?setTimeout(()=>go(true),150):go(true)})},
  stop(){seq++;speechSynthesis.cancel();fin()}}}
/* installed app window: no title bar, own icon, header doubles as the drag area */
function appIcon(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#14233c';x.beginPath();x.roundRect(20,20,216,216,48);x.fill();x.fillStyle='#fff';x.font='700 140px Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText('L',128,134);return c.toDataURL('image/png')}
async function appWindow(nativeDictation){
 const C=window.claude,desk=C&&C.use?await C.use('desktop').catch(()=>null):null;
 if(!desk||!desk.window)return;
 INAPP=true;document.body.classList.add('inapp');
 if(!nativeDictation){DICT=null;if(view.v!=='home')render()}
 try{await desk.app.dock.setIcon(appIcon())}catch(e){}
 try{const now=await desk.window.getOptions();
  if(!now||!now.applied||now.applied.titleBarStyle!=='hiddenInset')await desk.window.setOptions({titleBarStyle:'hiddenInset',trafficLightPosition:{x:20,y:24},dragHeight:12});
 }catch(e){}
}
(async()=>{
 await null;const C=window.claude;let a=null,t=null,d=null;
 if(C&&C.use)[a,t,d]=await Promise.all(['sample','tts','dictation'].map(n=>C.use(n).catch(()=>null)));
 AI=a;TTS=t||webTTS();DICT=d||webDict();if(TTS){try{const s0=TTS.stop.bind(TTS);TTS.stop=(...x)=>{sayTok++;return s0(...x)}}catch(e){}}
 if(DICT){
  DICT.onPartial(({text})=>cur&&cur.partial(text));
  DICT.onFinal(({text})=>cur&&cur.final(text));
  DICT.onState(({state})=>{listening=state==='listening';if(cur&&state==='idle')cur.setListening(false)});
 }
 if(!TTS)document.getElementById('voice').hidden=true;
 if(!C){AI=await remoteAI();if(AI){LEARNER=await ensureLearner();SAVE=!!LEARNER}}
 status(!!AI);
 if(view.v==='home')render();
 appWindow(!!d);
})();
const vbtn=document.getElementById('voice');
vbtn.onclick=()=>{voiceOn=!voiceOn;vbtn.textContent=voiceOn?'Voice on':'Voice off';vbtn.setAttribute('aria-pressed',voiceOn);if(!voiceOn&&TTS){try{TTS.stop()}catch(e){}}};
let sayTok=0;
const say=(text,voice)=>{sayTok++;return (voiceOn&&TTS&&text)?TTS.speak(String(text).slice(0,1900),{voice}).catch(()=>{}):Promise.resolve()};
const sayAfter=(p,text,voice)=>{const t=sayTok;return p.then(()=>{if(t===sayTok)return say(text,voice)})};
function friendly(e){
 const c=e&&e.code;
 if(c==='not_granted')return 'The AI coach was not given permission to run. Reload the page and choose Allow.';
 if(c==='rate_limited')return 'The coach is busy. Wait a few seconds, then try again.';
 if(c==='unavailable_here')return 'The AI coach is not available right now. Please try again in a moment.';
 return 'The coach could not respond just now. Please try again.';
}
/* hosted mode: AI goes through /api/chat; the access code is asked once and remembered */
const CODE_KEY='bs_access_v1';
async function apiPost(body,code,ms){const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),ms||58000);
 try{return await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json','x-access-code':code},body:JSON.stringify(body),signal:ctl.signal})}finally{clearTimeout(t)}}
function askCode(msg){return new Promise(res=>{
 const o=document.createElement('div');o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
 o.style.cssText='position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:#f4f5f7;font:inherit;padding:16px';
 o.innerHTML='<form style="background:#fff;border-radius:16px;padding:28px;width:100%;max-width:360px;box-shadow:0 8px 30px rgba(20,35,60,.12);text-align:left">'+
  '<div style="font-weight:600;font-size:18px;color:#14233c;margin-bottom:6px">Enter access code</div>'+
  '<div class="m" style="font-size:14px;color:#a33;min-height:18px;margin-bottom:10px"></div>'+
  '<input type="password" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Access code" style="width:100%;box-sizing:border-box;padding:12px;border:1px solid #cdd3dc;border-radius:10px;font:inherit;font-size:16px">'+
  '<button type="submit" style="margin-top:14px;width:100%;padding:12px;border:0;border-radius:10px;background:#14233c;color:#fff;font:inherit;font-weight:600;cursor:pointer">Continue</button></form>';
 o.querySelector('.m').textContent=msg||'';
 const f=o.querySelector('form'),i=o.querySelector('input');
 f.onsubmit=e=>{e.preventDefault();const v=i.value.trim();if(!v)return;o.remove();res(v)};
 document.body.appendChild(o);setTimeout(()=>i.focus(),50);
})}
async function remoteAI(){
 let code=store.get(CODE_KEY),msg='';
 const h=location.hash.match(/code=([^&]+)/);
 if(h){code=decodeURIComponent(h[1]);history.replaceState(null,'',location.pathname+location.search)}
 for(let tries=0;;tries++){
  let r=null;try{r=await apiPost({ping:true},code,15000)}catch(e){}
  if(!r)return null;
  if(r.status===401){store.set(CODE_KEY,'');msg=tries&&code?'That code did not work. Please try again.':'';code=await askCode(msg);continue}
  store.set(CODE_KEY,code);ACCESS=code||'';
  if(!r.ok&&r.status!==429)return null;
  break;
 }
 return async(prompt,opts)=>{
  let r;try{r=await apiPost({prompt,tier:opts&&opts.modelTier},code)}catch(e){throw {code:'unavailable_here'}}
  if(r.status===429)throw {code:'rate_limited'};
  if(r.status===401)store.set(CODE_KEY,'');
  const j=await r.json().catch(()=>null);
  if(!r.ok||!j||typeof j.text!=='string')throw {code:'unavailable_here'};
  if(opts&&opts.onText){try{opts.onText({text:j.text})}catch(e){}}
  return {text:j.text};
 };
}
/* results are saved to the training sheet through /api/results (hosted mode only), in the background */
const LEARNER_KEY='bs_learner_v1';let ACCESS='',LEARNER=null,SAVE=false;
function askName(){return new Promise(res=>{
 const o=document.createElement('div');o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
 o.style.cssText='position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:#f4f5f7;font:inherit;padding:16px';
 const inp='width:100%;box-sizing:border-box;padding:12px;border:1px solid #cdd3dc;border-radius:10px;font:inherit;font-size:16px;margin-top:6px';
 o.innerHTML='<form style="background:#fff;border-radius:16px;padding:28px;width:100%;max-width:360px;box-shadow:0 8px 30px rgba(20,35,60,.12);text-align:left">'+
  '<div style="font-weight:600;font-size:18px;color:#14233c;margin-bottom:14px">Welcome</div>'+
  '<label style="display:block;font-size:14px;color:#14233c">Your name<input name="n" autocomplete="name" maxlength="80" style="'+inp+'"></label>'+
  '<label style="display:block;font-size:14px;color:#14233c;margin-top:12px">Team or branch (optional)<input name="t" autocomplete="organization" maxlength="80" style="'+inp+'"></label>'+
  '<div style="font-size:13px;color:#5b6577;margin-top:12px">Your answers are saved for training review.</div>'+
  '<button type="submit" style="margin-top:14px;width:100%;padding:12px;border:0;border-radius:10px;background:#14233c;color:#fff;font:inherit;font-weight:600;cursor:pointer">Continue</button></form>';
 const f=o.querySelector('form'),n=f.elements.n,t=f.elements.t;
 f.onsubmit=e=>{e.preventDefault();const v=n.value.trim();if(!v){n.focus();return}o.remove();res({name:v,team:t.value.trim()})};
 document.body.appendChild(o);setTimeout(()=>n.focus(),50);
})}
async function ensureLearner(){
 try{const l=JSON.parse(store.get(LEARNER_KEY)||'null');if(l&&l.id&&l.name)return l}catch(e){}
 const a=await askName();
 const id=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():'l-'+Date.now().toString(36)+Math.random().toString(36).slice(2,10);
 const l={id,name:a.name,team:a.team};store.set(LEARNER_KEY,JSON.stringify(l));return l;
}
function saveResult(itemId,score,passed,missed,responses){
 if(!SAVE||!LEARNER)return;
 try{
  const body=JSON.stringify({learner:LEARNER,attempt:{item_id:itemId,score:num(score),passed:!!passed,missed:[...new Set(arr(missed).filter(Boolean).map(String))]},responses:arr(responses)});
  fetch('/api/results',{method:'POST',headers:{'Content-Type':'application/json','x-access-code':ACCESS},body,keepalive:body.length<60000})
   .then(r=>{if(!r.ok)console.warn('result not saved',r.status)}).catch(()=>console.warn('result not saved'));
 }catch(e){}
}
async function askAI(prompt,opts){
 if(!AI)throw {code:'unavailable_here'};
 return AI(prompt,Object.assign({cache:false},opts));
}
function parseJSON(t){const a=t.indexOf('{'),b=t.lastIndexOf('}');return JSON.parse(t.slice(a,b+1))}
async function askJSON(prompt,tier){
 let r=await askAI(prompt,{modelTier:tier||'default'});
 try{return parseJSON(r.text||'')}catch(e){
  r=await askAI(prompt+'\n\nReply with valid JSON only. No other text.',{modelTier:tier||'default'});
  return parseJSON(r.text||'');
 }
}
const MIC='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
function composer(onSend,ph,opt={}){
 const w=el('div','comp'),row=el('div','comprow'),ta=el('textarea'),mic=el('button','mic'),send=el('button','btn primary',opt.label||'Send');
 const idle=(!DICT&&INAPP)?'To speak, use Mac Dictation (mic key), then press '+(opt.multiline?'Command + Enter.':'Enter.'):DICT?'Tap the mic, speak, then tap it again to send.':'Voice input needs Google Chrome. You can also type your answer.';
 const hint=el('div','hint',idle);
 ta.rows=opt.rows||2;ta.placeholder=ph||'Speak or type your answer…';ta.setAttribute('aria-label','Your answer');
 mic.type=send.type='button';mic.innerHTML=MIC;mic.setAttribute('aria-label','Answer by voice');
 if(!DICT&&INAPP){mic.hidden=true;ta.addEventListener('pointerdown',()=>{if(TTS){try{TTS.stop()}catch(e){}}})}
 const o={w,base:'',busy:false,rec:false,live:false,stopping:false,
  partial(t){if(o.live)ta.value=(o.base?o.base+' ':'')+t},
  final(t){if(!o.live||!t)return;o.base=(o.base?o.base+' ':'')+t;ta.value=o.base},
  setListening(on){if(!on&&o.rec&&!o.stopping){o.rec=false;o.live=false;mic.classList.remove('on');hint.textContent='Mic stopped. Tap it to continue, or press Send.'}},
  sendIfText(){const v=ta.value.trim();if(!v||o.busy)return;ta.value='';o.base='';onSend(v)},
  setBusy(b){o.busy=b;send.disabled=mic.disabled=ta.disabled=b},
  focus(){ta.focus()},
  set(v){ta.value=v;o.base=v},
  restore(v){o.setBusy(false);o.set(v)}};
 const startRec=()=>{
  if(TTS){try{TTS.stop()}catch(e){}}
  cur=o;o.base=ta.value.trim();o.live=true;o.rec=true;o.stopping=false;mic.classList.add('on');hint.textContent='Listening… tap the mic again to send.';
  DICT.start().catch(e=>{const c=e&&e.code;o.live=o.rec=false;mic.classList.remove('on');hint.textContent=c==='not_granted'?'Microphone permission was declined. Allow it in the browser or app settings, or type your answer.':'Voice could not start'+(c?' ('+c+')':'')+'. Tap the mic again, or type your answer.'})};
 const stopRec=async()=>{
  if(o.stopping)return;o.stopping=true;hint.textContent='Finishing your answer…';
  try{await DICT.stop()}catch(e){}
  await new Promise(r=>setTimeout(r,300));
  o.live=o.rec=o.stopping=false;mic.classList.remove('on');hint.textContent=idle;o.sendIfText()};
 mic.onclick=()=>{if(!DICT){hint.textContent='Voice input needs Google Chrome. You can also type your answer.';return}
  if(o.rec&&cur===o){stopRec();return}startRec()};
 send.onclick=()=>{if(o.rec&&cur===o)stopRec();else o.sendIfText()};
 ta.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&(!opt.multiline||e.metaKey||e.ctrlKey)){e.preventDefault();send.onclick()}};
 add(row,mic,ta,send);add(w,row,hint);return o;
}
function seen(n,o={}){const t=n&&n.closest&&n.closest('.thread');if(!t){n&&n.scrollIntoView&&n.scrollIntoView(o);return}const a=n.offsetTop,b=a+n.offsetHeight;let y=t.scrollTop;if(o.block==='start'||a<y)y=a-8;else if(b>y+t.clientHeight)y=b-t.clientHeight+8;t.scrollTo({top:Math.max(0,y),behavior:o.behavior||'auto'})}
function bubble(thread,who,text,me){const m=el('div','msg '+(me?'me':'ai'));add(m,el('div','who',who),document.createTextNode(text));thread.append(m);seen(m,{block:'nearest',behavior:'smooth'});return m}
function typing(thread,t){const m=el('div','typing',t);thread.append(m);seen(m,{block:'nearest'});return m}
function ring(score){const r=54,c=2*Math.PI*r,v=Math.max(0,Math.min(100,+score||0));
 return `<svg class="ring" viewBox="0 0 130 130"><circle cx="65" cy="65" r="${r}" fill="none" stroke="var(--soft)" stroke-width="12"/><circle cx="65" cy="65" r="${r}" fill="none" stroke="${v>=70?'var(--ok)':v>=50?'#e0a100':'var(--red)'}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${c*v/100} ${c}" transform="rotate(-90 65 65)"/><text x="65" y="72" text-anchor="middle" font-family="Inter Tight" font-weight="700" font-size="32" fill="currentColor">${Math.round(v)}</text></svg>`}
function meter(name,v,parent){const r=el('div','meter'),b=el('div','bar'),i=el('i');v=Math.max(0,Math.min(100,Math.round(+v||0)));i.style.width=v+'%';if(v<50)i.className='low';b.append(i);add(r,el('span','',name),b,el('span','num',String(v)));parent.append(r)}
const err=(thread,e)=>{const b=el('div','banner',friendly(e));thread.append(b)};

/* ---------- navigation ---------- */
let view={v:'home'};
const go=v=>{view=v;if(rpTimer){clearInterval(rpTimer);rpTimer=null}if(TTS){try{TTS.stop()}catch(e){}}if(listening&&DICT)DICT.stop().catch(()=>{});cur=null;render();window.scrollTo(0,0)};
document.getElementById('home').onclick=()=>go({v:'home'});
document.getElementById('mgr').onclick=()=>go({v:'manager',crumb:'Manager view'});
function render(){app.replaceChildren();document.getElementById('crumb').textContent='Berjaya Sompo Playbook'+(view.crumb?' · '+view.crumb:'');({home,pick:picker,learn,product,roleplay,report:rpReport,psum,train,scorecard,manager}[view.v])()}
const backBtn=(to,label)=>{const b=el('button','back',label||'← Back');b.type='button';b.onclick=()=>go(to||{v:'home'});return b};
function printReport(name){const tt=document.title,d=new Date();
 document.querySelectorAll('details:not([open])').forEach(x=>{x.open=true;x.dataset.pp='1'});
 document.title=('LeapIn AI Coach report - '+(name||'Berjaya Sompo')+' - '+d.toISOString().slice(0,10)).replace(/[\\/:*?"<>|]/g,'');
 const ph=el('div','printhead','Berjaya Sompo · LeapIn AI Coach · Training report · '+d.toLocaleString('en-MY',{dateStyle:'long',timeStyle:'short'}));app.prepend(ph);
 const done=()=>{removeEventListener('afterprint',done);ph.remove();document.title=tt;document.querySelectorAll('details[data-pp]').forEach(x=>{x.open=false;delete x.dataset.pp})};
 addEventListener('afterprint',done);setTimeout(()=>window.print(),60)}
const pdfBtn=name=>btn('Download PDF report','',()=>printReport(name));
const keyOf=p=>(p.kind==='course'?'c:':'p:')+p.id;
const startProduct=p=>go({v:'product',p:Object.assign({kind:'product'},p),qi:0,res:[],crumb:p.name});
const startCourse=c=>go({v:'learn',c,crumb:c.name});
const startCheck=c=>go({v:'product',p:Object.assign({kind:'course'},c,{facts:c.lessons.map(l=>l.point+': '+l.explain).concat(c.qs.filter(q=>q.ref).map(q=>q.ref)),why:c.qs[2].why}),qi:0,res:[],crumb:c.name});
const restart=p=>p.kind==='course'?startCheck(COURSES.find(c=>c.id===p.id)):startProduct(PRODUCTS.find(x=>x.id===p.id));
const startRole=(s,tips)=>go({v:'roleplay',s,tips:tips||null,crumb:s.person.name});

function home(){
 const w=el('section','start');
 add(w,el('div','mute small','Berjaya Sompo staff and agent practice · about 3 minutes a session'),el('h1','','What would you like to practise today?'),el('p','','Speak or type as you would on the job. The AI coach listens, responds and scores you against a clear standard.'));
 const ch=el('div','choices three');
 const mk=(art,group,title,who,desc,cta,fn)=>{const b=el('button','choice');b.type='button';const a=el('div','art');a.innerHTML=art;const t=el('div','txt');add(t,el('span','group',group),el('span','badge',who),el('h2','',title),el('div','mute small desc',desc),el('div','go',cta+' →'));add(b,a,t);b.onclick=fn;return b};
 add(ch,
  mk(ART.shop(),'Insurance sales and service','Know the product','AI is your trainer','Explain cover, conditions and exclusions. Get a score, the points you missed and a stronger answer.','Choose a product',()=>go({v:'pick',k:'p',crumb:'Product knowledge'})),
  mk(ART.car(),'Insurance sales and service','Serve a customer','AI is your customer','Handle a real conversation: sales, renewal, a claim and a customer who needs extra care.','Choose a customer',()=>go({v:'pick',k:'s',crumb:'Customer conversations'})),
  mk(ART.ai(),'AI and technical skills','Master AI skills','AI is your lab partner','Prompt engineering, AI at work, data protection and evaluating AI, with a live Prompt Lab.','Choose a course',()=>go({v:'pick',k:'c',crumb:'AI and technical skills'})));
 w.append(ch);app.append(w);
 const n=el('p','note','Demo prepared for Berjaya Sompo. Product details are from berjayasompo.com.my; customers, courses and the SOP are a sample standard, customisable to Berjaya Sompo\'s own products and SOP.');n.style.textAlign='center';app.append(n);
}
function picker(){
 const w=el('section','picker'),list=el('div','rowsel');
 const row=(icon,title,sub,fn)=>{const b=el('button','pick');b.type='button';if(typeof icon==='string')b.innerHTML=icon;else b.append(icon);add(b,add(el('div','grow'),el('h3','',title),el('div','mute small',sub)),el('span','arrow','›'));b.onclick=fn;list.append(b)};
 const passed=k=>{const it=prog.items[k];return !it?'':it.tries>=3?' · needs one to one coaching':it.passed?' · passed':''};
 if(view.k==='p'){add(w,backBtn(),el('h1','','Pick a product to practise'));
  PRODUCTS.forEach(p=>row(ART[p.art](),p.name,p.tag+' · 3 questions'+passed('p:'+p.id),()=>startProduct(p)));
 }else if(view.k==='s'){add(w,backBtn(),el('h1','','Pick a customer to serve'));
  SCEN.forEach(s=>{const av=el('div','av big',s.person.name.replace(/^(Mr\.|Mdm\.|Puan)\s*/,'')[0]);av.style.background=s.person.c;row(av,s.person.name+' · '+s.title,s.setting+' · '+s.person.about,()=>startRole(s))});
 }else{add(w,backBtn(),el('h1','','Pick an AI course'));
  COURSES.forEach(c=>row(ART[c.art](),c.name,c.tag+' · 3 lessons, 3 checks'+passed('c:'+c.id),()=>startCourse(c)));
 }
 w.append(list);app.append(w);
}
function lessonCards(list){const ls=el('div','lessons');list.forEach((l,i)=>{const d=el('div','lesson');add(d,el('div','lnum',String(i+1)),add(el('div'),el('h3','',l.point||''),el('p','small',l.explain||''),add(el('div','say'),el('b','','Say it: '),document.createTextNode(l.say||''))));ls.append(d)});return ls}
function learn(){
 const {c}=view,box=el('section','card');
 add(app,backBtn({v:'pick',k:'c',crumb:'AI and technical skills'},'← All courses'),box);
 const head=el('div','coursehead'),ic=el('div','courseart');ic.innerHTML=ART[c.art]();
 add(head,ic,add(el('div'),el('div','mute small','AI and technical skills · learn, then prove it'),el('h1','',c.name),el('p','mute',c.intro)));
 add(box,head,lessonCards(c.lessons),add(el('div','row'),btn('Start the course check','primary',()=>startCheck(c)),el('span','small mute','Pass mark 70. A score under 70 opens a coaching module.')));
}

/* ---------- drill: products and courses ---------- */
function product(){
 const {p}=view,course=p.kind==='course';
 const qs=course?p.qs:[{t:'Introduce this cover to a customer in one sentence.',k:p.k1},{t:'Recommend it in one line, then walk through what it covers, one condition or exclusion, and who it suits.',k:p.k2},{t:'The customer is taking this cover. What would you responsibly check or offer next? Choose all that apply.',mc:1}];
 const q=qs[view.qi],label=['Question 1',course?'Workplace task':'Advice pitch',course?'Spot check':'Next best step'];
 const qname=view.qi===0?(course?'Core concept':'One-line intro'):view.qi===1?(q.lab?'Prompt Lab':label[1]):label[2];
 const sp=el('div','split'),side=el('aside','side card'),img=el('div','prodimg');img.innerHTML=ART[p.art]();
 const det=el('details'),ul=el('ul','facts');det.append(el('summary','',course?'Lesson notes':'Product sheet (from berjayasompo.com.my)'));(course?p.lessons.map(l=>l.point+': '+l.explain):p.facts).forEach(f=>ul.append(el('li','',f)));det.append(ul);
 const nav=el('div','qnav');qs.forEach((x,i)=>nav.append(el('span',i<view.qi?'done':i===view.qi?'on':'')));
 const tries=(prog.items[keyOf(p)]||{}).tries||0;if(!view.log)view.log=[];const log=view.log;
 add(side,img,el('h2','',p.name),el('div','mute small',p.tag),nav,tries?el('div','small mute','Check attempt '+Math.min(3,tries+1)+' of 3'):null,det);
 const right=el('section','card'),thread=el('div','thread');add(right,el('h3','','Coach'),thread);
 add(sp,side,right);app.append(sp);
 const intro=view.qi===0?(course?`Let's check ${p.name}. Answer as you would at work.\n\n`:`Let's practise ${p.name}. Answer as you would to a customer.\n\n`):'';
 bubble(thread,'AI coach · Question '+(view.qi+1)+' of 3',intro+q.t);say(q.t,'buttery');
 const next=()=>{if(view.qi<2)go({...view,qi:view.qi+1});else{const s=Math.round(view.res.reduce((a,r)=>a+r.score,0)/view.res.length);recordItem(keyOf(p),s);saveResult(keyOf(p),s,s>=70,view.res.flatMap(r=>arr(r.missed)),view.log);go({v:'psum',p,res:view.res,crumb:p.name+' · results'})}};
 if(q.mc){
  const options=q.opts||p.opts,why=q.why||p.why;
  const order=[...options.keys()];const shift=p.id.length%options.length;order.push(...order.splice(0,shift));
  const opts=el('div','opts'),sel=new Set();
  order.forEach(i=>{const o=options[i],b=el('button','opt');b.type='button';b.dataset.i=i;b.innerHTML=ART[o.a]();b.append(el('span','',o.n));b.setAttribute('aria-pressed','false');b.onclick=()=>{sel.has(i)?sel.delete(i):sel.add(i);b.classList.toggle('sel');b.setAttribute('aria-pressed',sel.has(i))};opts.append(b)});
  const sub=btn('Submit','primary',()=>{const total=options.filter(o=>o.ok).length;let s=0;
   [...opts.children].forEach(b=>{const i=+b.dataset.i,o=options[i];b.disabled=true;if(o.ok)b.classList.add('right');else if(sel.has(i))b.classList.add('wrong');if(sel.has(i))s+=o.ok?1:-1});
   const sc=num(100*s/total);log.push({speaker:'learner',question:q.t,answer:'Selected: '+([...sel].map(i=>options[i].n).join('; ')||'none'),score:sc,feedback:why||''});view.res.push({q:qname,score:sc,missed:options.filter((o,i)=>!!o.ok!==sel.has(i)).map(o=>(o.ok?'missed: ':'wrong choice: ')+o.n)});sub.remove();
   const fb=el('div','fb');add(fb,add(el('div','fbtop'),add(el('div','score'),document.createTextNode(sc),el('small','',' / 100')),el('div','',sc===100?'Spot on.':'Close. Green borders show the right choices.')),el('div','',why));
   fb.append(btn('See my results','dark',next));thread.append(fb);seen(fb,{block:'nearest',behavior:'smooth'});say(why,'buttery')});
  add(thread,opts,sub);return;
 }
 if(q.lab){promptLab(right,thread,next);return}
 if(q.doc){thread.append(add(el('div','docbox'),el('b','','AI draft to check'),el('div','',q.doc)))}
 let first=null,follow=null;const mine=view;
 const c=composer(async ans=>{
  bubble(thread,'You',ans,1);c.setBusy(true);const t=typing(thread,'Coach is scoring your answer…');
  const isF=first!==null;
  const prompt=`You are LeapIn AI Coach, a trainer for staff and agents of Berjaya Sompo, a general insurer in Malaysia. ${course?'This is a check in the course "'+p.name+'".':'This is a product knowledge drill. Expect clear, plain, accurate language with no pressure selling and no over-promising.'} Score the learner's answer. It may be speech-to-text, so ignore filler words and small transcription errors.
${course?'Course':'Product'}: ${p.name}
Reference facts (the only source of truth): ${p.facts.join('; ')}
${q.doc?'AI draft the learner is checking: "'+q.doc+'"\n':''}${isF?`Your follow-up question was: "${follow}". The learner should now cover what they missed: ${first.missed.join('; ')||'any remaining gaps'}.`:`Task: ${q.t}\nKey points the answer should cover: ${q.k.join('; ')}`}
Learner answer: """${ans}"""
Scoring: key point coverage 60%, accuracy against the reference facts 25%, clear delivery 15%. Equivalent wording counts. Any wrong or over-promising claim caps the score at 50. An answer that does not address the task scores under 20.
Return only JSON: {"score":0-100,"hit":["2-5 word label of each key point covered"],"missed":["2-5 word label of each key point missed"],"feedback":"max 2 sentences, under 35 words total, direct, second person","model_answer":"what a top performer would say, 1-3 natural sentences"${isF?'':',"followup":"one short follow-up question that makes them fix their biggest gap"'}}`;
  try{
   const r=await askJSON(prompt,'default');if(view!==mine)return;t.remove();
   const sc=num(r.score);log.push({speaker:'learner',question:isF?follow:q.t,answer:ans,score:sc,feedback:r.feedback||'',is_followup:isF});
   thread.append(scoreCard(sc,r,'Stronger answer: '));const fbSaid=say(r.feedback,'buttery');
   if(!isF){first={score:sc,missed:arr(r.missed)};follow=r.followup||'';
    if(follow&&sc<95){bubble(thread,'AI coach · Follow-up',follow);sayAfter(fbSaid,follow,'buttery');
     const skip=btn('Skip to next question','',()=>{view.res.push({q:qname,score:first.score,missed:first.missed});next()});skip.classList.add('skip');thread.append(skip);c.setBusy(false);c.focus();return}
    view.res.push({q:qname,score:first.score,missed:first.missed});
   }else{view.res.push({q:qname,score:first.score,after:sc,missed:arr(r.missed)});thread.querySelectorAll('.skip').forEach(b=>b.remove())}
   const n=btn('Next question','dark',next);thread.append(n);seen(n,{block:'nearest',behavior:'smooth'});c.w.remove();
  }catch(e){t.remove();err(thread,e);c.restore(ans)}
 });
 right.append(c.w);
}
function scoreCard(sc,r,label,badge){
 const fb=el('div','fb'),hits=el('div','chips');arr(r.hit).forEach(x=>hits.append(el('span','chip ok','✓ '+x)));arr(r.missed).forEach(x=>hits.append(el('span','chip bad','✕ '+x)));
 const md=el('div','model');add(md,el('b','',label),document.createTextNode(r.model_answer||''));
 const msg=el('div');if(badge)add(msg,badge,document.createElement('br'));msg.append(document.createTextNode(r.feedback||''));
 add(fb,add(el('div','fbtop'),add(el('div','score'),document.createTextNode(sc),el('small','',' / 100')),msg),hits,md);
 setTimeout(()=>seen(fb,{block:'nearest',behavior:'smooth'}),30);
 return fb;
}

/* ---------- Prompt Lab ---------- */
function promptLab(right,thread,next){
 const mine=view;let task=LAB[0],tries=0,best=0,bestMissed=[],history=[],done=false;
 const pickRow=el('div','chips tasks'),goal=el('p','small'),doc=el('div','docbox');
 const show=()=>{goal.textContent='Goal: '+task.goal;doc.replaceChildren(el('b','','Source (sample data, attached to your prompt automatically)'),el('div','',task.doc));[...pickRow.children].forEach(b=>{const on=b.dataset.id===task.id;b.classList.toggle('lit',on);b.setAttribute('aria-pressed',on)})};
 LAB.forEach(t=>{const b=el('button','chip task',t.n);b.type='button';b.dataset.id=t.id;b.onclick=()=>{if(tries)return;task=t;show()};pickRow.append(b)});
 add(thread,pickRow,goal,doc);show();
 const c=composer(async text=>{
  tries++;pickRow.querySelectorAll('button').forEach(b=>b.disabled=true);
  bubble(thread,'Your prompt · attempt '+tries+' of 3',text,1);c.setBusy(true);c.w.hidden=true;
  const out=bubble(thread,'What your prompt produced','Running your prompt…');const body=out.lastChild;let t=null;
  try{
   const run=await askAI(`${text}\n\n---\nSource material:\n${task.doc}\n---\nReply in plain text without markdown. Keep it under 180 words unless the request above says otherwise.`,{modelTier:'quick',onText:({text:x})=>{body.textContent=x}});
   if(view!==mine)return;body.textContent=run.text||'';
   t=typing(thread,'Coach is scoring your prompt…');
   const r=await askJSON(`You are LeapIn AI Coach, teaching prompt engineering to staff of a general insurer in Malaysia. Score the learner's PROMPT, not the output's luck. The source material is attached to every prompt automatically, so do not penalise them for not pasting it, but reward telling the AI to rely only on it.
Task goal: ${task.goal}
Source material: ${task.doc}
Learner's prompt: """${text}"""
Output it produced: """${run.text}"""
Criteria, each 0-100: role = states a role and the audience; context = gives purpose and says to use the source; task = specific, unambiguous task; format = names structure and length; limits = rules for accuracy, missing information, no invented facts or promises; safety = protects personal data, sets tone and care. A criterion that is absent scores under 30. A one-line vague prompt scores under 40 overall; 70 requires most criteria present; 90+ is excellent.
Return only JSON: {"score":0-100,"criteria":{"role":{"score":0,"evidence":"short verbatim quote from the prompt, or empty"},"context":{},"task":{},"format":{},"limits":{},"safety":{}},"feedback":"max 2 sentences, second person","output_problem":"one sentence on the biggest weakness or error in the output, or empty","better_prompt":"an improved prompt under 90 words"}`,'default');
   if(view!==mine)return;t.remove();const sc=num(r.score);history.push(sc);if(mine.log)mine.log.push({speaker:'learner',question:'Prompt Lab · '+task.n+' · attempt '+tries,answer:text,score:sc,feedback:r.feedback||''});
   if(sc>=best){best=sc;bestMissed=RUBRIC.filter(([k])=>num(((r.criteria||{})[k]||{}).score)<60).map(([,n])=>'prompt '+n.toLowerCase())}
   const fb=el('div','fb'),rub=el('div','rubric');
   RUBRIC.forEach(([k,n])=>{const v=(r.criteria||{})[k]||{};meter(n,v.score,rub);if(v.evidence)rub.append(el('div','quote','“'+v.evidence+'”'))});
   const md=el('div','model');add(md,el('b','','Stronger prompt: '),document.createTextNode(r.better_prompt||''));
   add(fb,add(el('div','fbtop'),add(el('div','score'),document.createTextNode(sc),el('small','',' / 100')),add(el('div'),el('span','level '+(sc>=70?'ok':'low'),sc>=70?'Passed':'Not yet'),document.createElement('br'),document.createTextNode(r.feedback||''))),history.length>1?el('div','small mute','Your attempts: '+history.join(' → ')):null,rub,r.output_problem?add(el('p','basket miss'),el('b','','In the output: '),document.createTextNode(r.output_problem)):null,md);
   thread.append(fb);seen(fb,{block:'start',behavior:'smooth'});say(r.feedback,'buttery');
   const nx=el('div','row');
   const cont=btn('Next question',sc>=70||tries>=3?'primary':'',()=>{if(done)return;done=true;view.res.push({q:'Prompt Lab',score:best,missed:bestMissed});next()});
   if(tries<3){const again=btn('Improve and run again',sc>=70?'':'primary',()=>{nx.remove();c.w.hidden=false;c.setBusy(false);c.set(text);c.focus();seen(c.w,{block:'end',behavior:'smooth'})});add(nx,again,cont)}else{add(nx,cont);c.w.remove()}
   thread.append(nx);
  }catch(e){if(t)t.remove();out.remove();tries--;err(thread,e);c.w.hidden=false;c.restore(text)}
 },'Write your prompt here…',{rows:4,multiline:true,label:'Run my prompt'});
 right.append(c.w);
}

/* ---------- results, coaching ---------- */
function psum(){
 const {p,res}=view,course=p.kind==='course',avg=Math.round(res.reduce((a,r)=>a+r.score,0)/res.length),pass=avg>=70;
 const tries=(prog.items[keyOf(p)]||{}).tries||0,locked=!pass&&tries>=3;
 const c=el('section','card'),h=el('div','rephead'),ri=el('div');ri.innerHTML=ring(avg);
 add(h,ri,add(el('div'),el('div','mute small',(course?'Course check · ':'Product knowledge · ')+p.name),el('span','level '+(avg>=80?'ok':avg>=70?'mid':'low'),avg>=80?(course?'Passed with strength':'Customer-ready'):avg>=70?'Passed':'Coaching required'),el('h1','',pass?(course?'Course check passed':'Ready for your next customer'):locked?'Three tries used. Your manager will coach you one to one':'Complete your coaching module before you retry'),el('p','mute',pass?'First-attempt scores. Keep going while it is fresh.':'You scored under 70, so the AI coach has built a short module on exactly what you missed.'+(locked?' This is flagged in the manager view.':' Finish it, then retry. Attempt '+tries+' of 3 used.'))));
 const m=el('div');res.forEach(r=>{meter(r.q,r.score,m);if(r.after!=null)m.append(el('div','small mute','After coaching follow-up: '+r.after))});
 add(c,h,m);app.append(c);
 if(pass){const row=el('div','row');row.style.marginTop='18px';
  if(course){const i=COURSES.findIndex(x=>x.id===p.id),nxt=COURSES[(i+1)%COURSES.length];add(row,btn('Next course: '+nxt.name,'primary',()=>startCourse(nxt)),btn('See my scorecard','',()=>go({v:'scorecard',crumb:'Scorecard'})),btn('Back to playbook','',()=>go({v:'home'})),pdfBtn(p.name))}
  else{const s=SCEN.find(x=>x.ref===p.id)||SCEN[0];add(row,btn('Practise with '+s.person.name,'primary',()=>startRole(s)),btn('Retry this product','',()=>restart(p)),btn('Back to playbook','',()=>go({v:'home'})),pdfBtn(p.name))}
  c.append(row);return}
 {const r0=el('div','row');r0.style.marginTop='18px';r0.append(pdfBtn(p.name));c.append(r0)}
 const mod=el('section','card module');app.append(mod);
 const build=()=>{
  mod.replaceChildren();
  const t=typing(mod,'AI coach is building your coaching module from the points you missed…');
  const missed=[...new Set(res.flatMap(r=>arr(r.missed)))];
  const prompt=`You are LeapIn AI Coach, a trainer for staff and agents of Berjaya Sompo, a general insurer in Malaysia. The learner scored ${avg}/100 on a ${course?'course check':'product knowledge drill'} and must complete a short coaching module.
${course?'Course':'Product'}: ${p.name}
Reference facts: ${p.facts.join('; ')}
Note: ${p.why}
Scores: ${res.map(r=>r.q+' '+r.score).join(', ')}
What they missed or got wrong: ${missed.join('; ')||'the main points'}
Build a module that fixes exactly these gaps. Use only the reference facts and note; invent no product terms or figures.
Return only JSON: {"title":"short module title","why":"one sentence on why this matters at work","lessons":[{"point":"2-5 word label","explain":"one sentence","say":"a natural line the learner can say or write"}],"drills":[{"q":"a short practice question","keys":["2-5 word key points the answer must include"]}]}
Give 3 lessons and 3 drills, ordered from the biggest gap.`;
  askJSON(prompt,'default').then(r=>{
   t.remove();const drills=arr(r.drills);if(!drills.length)throw new Error('empty');
   add(mod,el('div','small mute','Required coaching module · about 3 minutes'),el('h2','',r.title||'Coaching module'),el('p','',r.why||''),lessonCards(arr(r.lessons)),el('div','small mute','Practice drills: 0 of '+drills.length+' passed'),add(el('div','row'),btn('Start practice drills','primary',()=>go({v:'train',p,mod:r,i:0,done:[],crumb:p.name+' · coaching'})),btn('Back to playbook','',()=>go({v:'home'}))));
  }).catch(e=>{t.remove();err(mod,e);mod.append(add(el('div','row'),btn('Build my module again','primary',build),btn('Back to playbook','',()=>go({v:'home'}))))});
 };
 build();
}
function train(){
 const {p,mod,i,done}=view,drills=arr(mod.drills),d=drills[i];
 if(!d){finishTrain();return}
 const sp=el('div','split'),side=el('aside','side card');
 const lst=el('div','steplist');drills.forEach((x,k)=>{const it=el('div','stepitem'+(k<i?' lit':''));add(it,el('b','',k<i?'✓':String(k+1)),el('span','',k===i?'Drill '+(k+1)+' · in progress':'Drill '+(k+1)));lst.append(it)});
 const ls=el('details');ls.append(el('summary','','Lesson recap'));const u=el('ul','facts');arr(mod.lessons).forEach(l=>u.append(el('li','',(l.point||'')+': '+(l.say||''))));ls.append(u);
 add(side,el('div','small mute','Coaching module · '+p.name),el('h2','',mod.title||'Coaching module'),el('p','small','Pass each drill with 70 or more to complete the module.'),lst,ls);
 const right=el('section','card'),thread=el('div','thread');add(right,el('h3','','Coach'),thread);add(sp,side,right);app.append(sp);
 bubble(thread,'AI coach · Drill '+(i+1)+' of '+drills.length,d.q);say(d.q,'buttery');
 let tries=0;const mine=view;
 const c=composer(async ans=>{
  bubble(thread,'You',ans,1);c.setBusy(true);const t=typing(thread,'Coach is checking your answer…');
  const prompt=`You are LeapIn AI Coach, scoring a practice answer from a Berjaya Sompo staff member or agent (may be speech-to-text; ignore filler and small transcription errors).
Topic: ${p.name}. Reference facts: ${p.facts.join('; ')}
Practice question: ${d.q}
Key points required: ${arr(d.keys).join('; ')}
Answer: """${ans}"""
Score 0-100: key point coverage 70%, accuracy 20%, clear delivery 10%. Equivalent wording counts. Wrong claims cap at 50.
Return only JSON: {"score":0-100,"hit":["2-5 word labels"],"missed":["2-5 word labels"],"feedback":"under 25 words, second person","model_answer":"1-2 natural sentences"}`;
  try{
   const r=await askJSON(prompt,'default');if(view!==mine)return;t.remove();tries++;const sc=num(r.score),ok=sc>=70;
   if(!view.log)view.log=[];view.log.push({speaker:'learner',question:d.q,answer:ans,score:sc,feedback:r.feedback||'',is_followup:tries>1});
   thread.append(scoreCard(sc,r,'Model answer: ',el('span','level '+(ok?'ok':'low'),ok?'Passed':'Not yet')));say(r.feedback,'buttery');
   if(ok||tries>=3){done.push({q:d.q,score:sc,tries,passed:ok});c.w.remove();
    const n=btn(i+1<drills.length?'Next drill':'Finish module','primary',()=>go({...view,i:i+1}));thread.append(n);setTimeout(()=>seen(n,{block:'nearest',behavior:'smooth'}),60)}
   else{
    const nx=el('div','nextstep');
    const inc=el('div','chips');arr(r.missed).forEach(x=>inc.append(el('span','chip bad',x)));
    const again=btn('Answer again','primary',()=>{nx.remove();bubble(thread,'AI coach · Drill '+(i+1)+' · attempt '+(tries+1)+' of 3',d.q);c.setBusy(false);c.focus();seen(c.w,{block:'end',behavior:'smooth'})});
    const lis=btn('Hear the model answer','',()=>say(r.model_answer,'buttery'));
    const sk=btn('Skip this drill','',()=>{done.push({q:d.q,score:sc,tries,passed:false});go({...view,i:i+1})});
    add(nx,el('div','small mute','Next step'),el('h3','','Try this drill again: attempt '+(tries+1)+' of 3'),el('p','small',arr(r.missed).length?'Answer the same question again and this time include:':'Answer the same question again, using the model answer as your guide.'),arr(r.missed).length?inc:null,add(el('div','row'),again,lis,sk));
    thread.append(nx);c.setBusy(true);setTimeout(()=>seen(nx,{block:'nearest',behavior:'smooth'}),60)}
  }catch(e){t.remove();err(thread,e);c.restore(ans)}
 });
 right.append(c.w);
}
function finishTrain(){
 const {p,done}=view;app.replaceChildren();
 const passed=done.filter(x=>x.passed).length,avg=done.length?Math.round(done.reduce((a,x)=>a+x.score,0)/done.length):0,all=passed===done.length;
 const locked=((prog.items[keyOf(p)]||{}).tries||0)>=3;
 if(!view.saved){view.saved=1;saveResult('m:'+p.id,avg,all,done.filter(x=>!x.passed).map(x=>'drill not passed: '+x.q),view.log)}
 const c=el('section','card'),h=el('div','rephead'),ri=el('div');ri.innerHTML=ring(avg);
 add(h,ri,add(el('div'),el('div','mute small','Coaching module · '+p.name),el('span','level '+(all?'ok':'mid'),all?'Module complete':'Completed with gaps'),el('h1','',locked?'Module complete. Book your one to one with your manager.':all?'Coaching complete. Now prove it on the full check.':'Module finished. Retry the full check to lock it in.'),el('p','mute',passed+' of '+done.length+' drills passed.')));
 const m=el('div');done.forEach((x,k)=>{meter('Drill '+(k+1),x.score,m);m.append(el('div','small mute',x.q+(x.tries>1?' · '+x.tries+' attempts':'')))});
 const row=el('div','row');row.style.marginTop='18px';
 add(row,locked?btn('Open manager view','primary',()=>go({v:'manager',crumb:'Manager view'})):btn('Retry '+p.name,'primary',()=>restart(p)),btn('Back to playbook','',()=>go({v:'home'})),pdfBtn(p.name+' coaching'));
 add(c,h,m,row);app.append(c);say(all?'Coaching complete.':'Module finished.','buttery');
}

/* ---------- customer roleplay ---------- */
function roleplay(){
 const s=view.s,st={turns:[{w:'s',t:s.opening}],lit:new Set(),mood:50,left:300,ended:false};view.st=st;
 const sp=el('div','split'),side=el('aside','side');
 const pc=el('div','card'),ps=el('div','persona'),av=el('div','av',s.person.name.replace(/^(Mr\.|Mdm\.|Puan)\s*/,'')[0]);av.style.background=s.person.c;
 const vOf=()=>store.get('bs_voice_'+s.id)||s.voice;
 const vb=el('button','vbtn','Change voice');vb.type='button';vb.onclick=()=>{const L=['rounded','buttery','airy','glassy'];const n=L[(L.indexOf(vOf())+1)%L.length];store.set('bs_voice_'+s.id,n);if(TTS){try{TTS.stop()}catch(e){}}say('Hello, this is '+s.person.name+'.',n)};if(!TTS)vb.hidden=true;
 add(ps,av,add(el('div'),el('h3','',s.person.name+' · customer'),el('div','mute small',s.person.about)),vb);
 add(pc,ps,el('h2','',s.title),el('p','small',s.objective));
 const md=el('div','mood'),mb=el('div','moodbar'),mi=el('i');mi.style.left='50%';mb.append(mi);add(md,el('span','small','Customer mood'),mb);
 const tm=el('div','row'),timer=el('span','timer','5:00');add(tm,el('span','mute small','Time left'),timer);
 add(pc,md,tm);
 const focus=view.tips&&view.tips.length?(()=>{const f=el('div','card focus');add(f,el('h3','','Coach focus for this attempt'));const u=el('ul','list');view.tips.forEach(t=>u.append(el('li','',t)));f.append(u);return f})():null;
 const sc=el('div','card');add(sc,el('h3','','SOP steps you have shown'),el('div','mute small','Lights up live as you use each step'));
 const sl=el('div','steplist');STEPS.forEach((x,i)=>{const it=el('div','stepitem');it.id='st-'+x.id;add(it,el('b','',String(i+1)),el('span','',x.n));sl.append(it)});sc.append(sl);
 add(side,pc,focus,sc);
 const right=el('section','card'),thread=el('div','thread');
 const finish=()=>go({v:'report',s,st,crumb:s.person.name+' · report'});
 const end=btn('End & get my report','dark',finish);
 const top=el('div','row');add(top,add(el('div'),el('h3','','Customer conversation'),el('div','mute small',s.setting)),end);top.style.justifyContent='space-between';
 add(right,top,thread);add(sp,side,right);app.append(sp);
 bubble(thread,s.person.name,s.opening);say(s.opening,vOf());
 rpTimer=setInterval(()=>{st.left--;timer.textContent=Math.floor(st.left/60)+':'+String(st.left%60).padStart(2,'0');if(st.left<=0)finish()},1000);
 const mine=view;
 const c=composer(async ans=>{
  st.turns.push({w:'a',t:ans});bubble(thread,'You',ans,1);c.setBusy(true);const t=typing(thread,s.person.name+' is thinking…');
  const tx=st.turns.map(x=>(x.w==='s'?'Customer: ':'Advisor: ')+x.t).join('\n');
  const prompt=`You are role-playing a customer of Berjaya Sompo, a general insurer in Malaysia, so an advisor can practise. Setting: ${s.setting}. Stay fully in character. Never coach, never mention AI or scores.
Persona: ${s.person.name}, ${s.person.about}.
Hidden brief (never reveal directly; reveal details only when asked good questions): ${s.brief}
How to react: speak naturally in Malaysian English, 1 to 3 short sentences, no stage directions. Jargon, pressure, vague or over-promising lines make you shorter and cooler. Genuine care, good questions and clear honest explanations make you warmer. When you decide what to do, or the issue is settled, or you give up, say so naturally and set ended to true.
SOP step ids: ${STEPS.map(x=>x.id+' = '+x.d).join('; ')}.
Conversation so far:
${tx}
Return only JSON: {"reply":"your next line as ${s.person.name}","steps":["ids of SOP steps the advisor's LAST line clearly showed"],"mood":0-100,"ended":true or false}`;
  try{
   const r=await askJSON(prompt,'quick');t.remove();if(view!==mine)return;
   const reply=String(r.reply||'…');st.turns.push({w:'s',t:reply});bubble(thread,s.person.name,reply);
   arr(r.steps).forEach(id=>{if(STEPS.some(x=>x.id===id)){st.lit.add(id);const n=document.getElementById('st-'+id);if(n)n.classList.add('lit')}});
   if(r.mood!=null&&!isNaN(+r.mood))st.mood=num(r.mood);mi.style.left=st.mood+'%';
   const spoken=say(reply,vOf());
   if(r.ended){st.ended=true;if(rpTimer){clearInterval(rpTimer);rpTimer=null}c.w.remove();end.hidden=true;const b=el('div','fb');add(b,el('div','',s.person.name+' has made a decision. See how you did.'),btn('Get my coaching report','primary',finish));thread.append(b);setTimeout(()=>seen(b,{block:'nearest',behavior:'smooth'}),60);return}
   c.setBusy(false);c.focus();await spoken;
  }catch(e){t.remove();err(thread,e);st.turns.pop();c.restore(ans)}
 },'Speak or type what you\'d say to '+s.person.name+'…');
 right.append(c.w);
}
async function rpReport(){
 const {s,st}=view,box=el('section','card');app.append(box);
 if(!st.turns.some(t=>t.w==='a')){add(box,el('h2','','No conversation to score yet'),el('p','mute','Say at least one line to the customer, then end the session.'),btn('Try again','primary',()=>startRole(s)));return}
 const mine=view;
 const show=(r,prev)=>{
  const ov=num(r.overall);
  const lv=ov>=80?'Customer-ready':ov>=70?'Passed, keep sharpening':'Needs coaching';
  const h=el('div','rephead'),ri=el('div');ri.innerHTML=ring(ov);
  const info=el('div');add(info,el('div','mute small','Customer conversation · '+s.person.name+' · '+s.title),add(el('div','row'),el('span','level '+(ov>=80?'ok':ov>=70?'mid':'low'),lv),prev!=null?el('span','small mute','Last attempt '+prev+' → now '+ov+' ('+(ov-prev>=0?'+':'')+(ov-prev)+')'):null),el('h1','',r.verdict||'Session report'));
  if(r.outcome)info.append(add(el('p','basket'),el('b','','Outcome: '),document.createTextNode(r.outcome)));
  if(r.missed)info.append(add(el('p','basket miss'),el('b','','Left unaddressed: '),document.createTextNode(r.missed)));
  info.append(r.risk?add(el('p','basket miss'),el('b','','Conduct watch: '),document.createTextNode(r.risk)):add(el('p','basket'),el('b','','Conduct watch: '),document.createTextNode('No misleading or over-promising statement found.')));
  add(h,ri,info);
  const cols=el('div','cols'),a=el('div'),b=el('div');
  a.append(el('h3','','Six-step SOP scores'));STEPS.forEach(x=>{const v=(r.steps||{})[x.id]||{};meter(x.n,v.score,a);if(v.comment)a.append(el('div','small',v.comment));if(v.evidence)a.append(el('div','quote','“'+v.evidence+'”'))});
  const su=el('ul','list');arr(r.strengths).forEach(x=>su.append(el('li','',x)));
  const iu=el('ol','list');arr(r.improve).forEach(x=>iu.append(add(el('li'),el('b','',(x.title||x)+'. '),document.createTextNode(x.tip||''))));
  add(b,el('h3','','What worked'),su,el('h3','','Fix next time'),iu);
  if(r.rewrite&&r.rewrite.original){const rw=el('div','rewrite');add(rw,add(el('div','before'),el('b','','You said: '),document.createTextNode(r.rewrite.original)),add(el('div','after'),el('b','','Try: '),document.createTextNode(r.rewrite.better||'')));add(b,el('h3','','Line rewrite'),rw)}
  add(cols,a,b);
  const tips=arr(r.improve).map(x=>(x.title||x)+(x.tip?': '+x.tip:''));
  const plan=el('div','plan');plan.append(el('h2','','Your training plan'));
  const pl=el('div','plangrid');
  const items=[];
  if(r.repeat||ov<80)items.push({kind:'roleplay',id:s.id,why:'Retry '+s.person.name+' with your coach focus points pinned on screen.',again:1});
  arr(r.plan).forEach(p=>{if(!(p.kind==='roleplay'&&p.id===s.id))items.push(p)});
  items.map(p=>({p,sc:p.kind==='roleplay'?SCEN.find(x=>x.id===p.id):null,pr:p.kind==='product'?PRODUCTS.find(x=>x.id===p.id):null,co:p.kind==='course'?COURSES.find(x=>x.id===p.id):null})).filter(x=>x.sc||x.pr||x.co).slice(0,3).forEach(({p,sc,pr,co},i)=>{
   const c=el('div','plancard'+(i===0?' first':''));
   const bt=btn('Start session',i===0?'primary':'',()=>sc?startRole(sc,sc.id===s.id?tips:null):pr?startProduct(pr):startCourse(co));
   add(c,el('div','small mute',(i===0?'Recommended next · ':'')+(sc?'Customer conversation':pr?'Product drill':'AI course')),el('h3','',sc?(p.again?'Retry: ':'')+sc.person.name+' · '+sc.title:(pr||co).name),el('p','small',p.why||''),bt);pl.append(c)});
  plan.append(pl);
  const mn=r.manager_note?add(el('div','mgr'),el('b','','Team leader view: '),document.createTextNode(r.manager_note)):null;
  const det=el('details'),txb=el('div','tx');det.append(el('summary','','Full transcript'));st.turns.forEach(x=>txb.append(add(el('div'),el('b','',x.w==='s'?s.person.name+': ':'You: '),document.createTextNode(x.t))));det.append(txb);
  const row=add(el('div','row'),btn('See my scorecard','',()=>go({v:'scorecard',crumb:'Scorecard'})),btn('Back to playbook','',()=>go({v:'home'})),pdfBtn(s.person.name+' role-play'));row.style.marginTop='16px';
  add(box,h,cols,plan,mn,det,row);
 };
 if(view.report){show(view.report,view.prev);return}
 const t=typing(box,'Analysing your conversation against the six-step SOP…');
 const tx=st.turns.map(x=>(x.w==='s'?'Customer: ':'Advisor: ')+x.t).join('\n');
 const prev=prog.rp[s.id]!=null?prog.rp[s.id]:null;
 const ref=PRODUCTS.find(p=>p.id===s.ref);
 const prompt=`You are LeapIn AI Coach, a strict but fair coach for advisors of Berjaya Sompo, a general insurer in Malaysia. Evaluate the advisor in this practice conversation. Your report decides whether they are ready to serve customers, so it must be specific, evidence-based and calibrated. Fair treatment of customers matters: accurate information, no pressure, no over-promising, extra care for vulnerable customers.
Scenario: ${s.title} (${s.setting}). Objective: ${s.objective}
Customer's hidden needs: ${s.brief}
Product reference (the only source of truth for ${ref.name}): ${ref.facts.join('; ')}
The conversation ${st.ended?'ended with the customer deciding':'was stopped by the advisor or timer before the customer decided'}.
Six SOP steps: ${STEPS.map(x=>x.id+' = '+x.n+' ('+x.d+')').join('; ')}
Calibration: an untrained advisor typically scores 35-60; 80+ means ready; 90+ only for near-perfect, natural, accurate handling. A step not attempted scores 0. Any inaccurate or over-promising statement caps overall at 60.
Available next sessions (use these exact ids): roleplay: ${SCEN.map(x=>x.id+' = '+x.title).join('; ')}; product: ${PRODUCTS.map(x=>x.id+' = '+x.name).join('; ')}; course: ${COURSES.map(x=>x.id+' = '+x.name).join('; ')}.
Transcript:
${tx}
Return only JSON:
{"overall":0-100,"verdict":"one short sentence","outcome":"what the customer decided or how it ended, one sentence","missed":"the main need or step left unaddressed, one sentence, or empty","risk":"any inaccurate, misleading, pressuring or over-promising statement by the advisor, one sentence, or empty",
"steps":{"greet":{"score":0,"comment":"one sentence","evidence":"short verbatim quote from the advisor, or empty"},"needs":{},"care":{},"advise":{},"clear":{},"close":{}},
"strengths":["2 specific points"],"improve":[{"title":"short imperative","tip":"how to do it, one sentence"}],
"rewrite":{"original":"one weak advisor line, verbatim","better":"how a top advisor would say it"},
"plan":[{"kind":"roleplay, product or course","id":"an id from the list","why":"one sentence on what this session trains"}],
"repeat":true if they should retry this same scenario first,
"manager_note":"one sentence for the team leader"}
Give 3 improve items and 2 or 3 plan items, most important first.`;
 try{
  const r=await askJSON(prompt,'default');if(view!==mine)return;t.remove();
  view.report=r;view.prev=prev;prog.rp[s.id]=num(r.overall);save();
  show(r,prev);say((r.verdict||'')+' Your recommended next session is ready below.','buttery');
  {const ov=num(r.overall);saveResult('r:'+s.id,ov,ov>=70,[r.missed,r.risk].concat(arr(r.improve).map(x=>x&&(x.title||x))),st.turns.map(x=>({speaker:x.w==='s'?'customer':'learner',answer:x.t})).concat([{speaker:'coach',score:ov,feedback:[r.verdict,r.manager_note].filter(Boolean).join(' ')}]))}
 }catch(e){if(view!==mine)return;t.remove();err(box,e);box.append(add(el('div','row'),btn('Retry report','primary',()=>go(view)),btn('Back to playbook','',()=>go({v:'home'}))))}
}

/* ---------- scorecard and manager view ---------- */
function nextFor(a){
 if(a==='prod'){const p=PRODUCTS.find(x=>!(prog.items['p:'+x.id]||{}).passed)||PRODUCTS[0];return {kind:'Product drill',name:p.name,go:()=>startProduct(p)}}
 if(a==='cust'){const s=SCEN.find(x=>(prog.rp[x.id]||0)<70)||SCEN[3];return {kind:'Customer conversation',name:s.person.name+' · '+s.title,go:()=>startRole(s)}}
 const c=COURSES.find(x=>x.area===a);return {kind:'AI course',name:c.name,go:()=>startCourse(c)};
}
function planFor(scores){
 const list=AREAS.map(a=>({a,v:scores(a.id)})).sort((x,y)=>(x.v==null?-1:x.v)-(y.v==null?-1:y.v)).slice(0,3);
 const g=el('div','plangrid');
 list.forEach(({a,v},i)=>{const n=nextFor(a.id),c=el('div','plancard'+(i===0?' first':''));
  add(c,el('div','small mute',(i===0?'Recommended next · ':'')+n.kind),el('h3','',n.name),el('p','small',a.n+(v==null?': not assessed yet.':': '+v+' / 100.')),btn('Start session',i===0?'primary':'',n.go));g.append(c)});
 return g;
}
function scorecard(){
 const box=el('section','card');add(app,backBtn(),box);
 const vals=AREAS.map(a=>areaScore(a.id)),done=vals.filter(v=>v!=null);
 if(!done.length){add(box,el('h2','','Your scorecard is empty'),el('p','mute','Finish a practice session, then come back.'),add(el('div','row'),btn('Back to playbook','primary',()=>go({v:'home'}))));return}
 const avg=Math.round(done.reduce((a,b)=>a+b,0)/done.length);
 const h=el('div','rephead'),ri=el('div');ri.innerHTML=ring(avg);
 add(h,ri,add(el('div'),el('div','mute small','My scorecard · '+done.length+' of '+AREAS.length+' skill areas assessed'),el('span','level '+(avg>=80?'ok':avg>=70?'mid':'low'),avg>=80?'Strong':avg>=70?'On track':'Building'),el('h1','','Where you stand today')));
 const cols=el('div','cols'),a=el('div'),b=el('div');
 a.append(el('h3','','Skill areas'));AREAS.forEach((x,i)=>{if(vals[i]==null)a.append(add(el('div','meter'),el('span','',x.n),el('span','small mute','Not assessed yet'),el('span','num','–')));else meter(x.n,vals[i],a)});
 const list=(f,empty)=>{const u=el('ul','list');AREAS.forEach((x,i)=>{if(vals[i]!=null&&f(vals[i]))u.append(el('li','',x.n+' · '+vals[i]))});if(!u.children.length)u.append(el('li','mute',empty));return u};
 add(b,el('h3','','Strengths (70 and above)'),list(v=>v>=70,'Nothing yet.'),el('h3','','Gaps (under 70)'),list(v=>v<70,'No gaps in what has been assessed.'));
 add(cols,a,b);
 add(box,h,cols,add(el('div','plan'),el('h2','','Next recommended'),planFor(areaScore)));
 {const r0=el('div','row');r0.style.marginTop='16px';r0.append(pdfBtn('Scorecard'));box.append(r0)}
}
function manager(){
 const box=el('section','card');add(app,backBtn(),box);
 const you={n:'You',r:'This session',s:AREAS.map(a=>areaScore(a.id)),me:1};
 const rows=[you].concat(TEAM);
 add(box,el('div','mute small','Manager view · sample team data for demonstration; your own row is live'),el('h1','','Team skills heatmap'));
 const band=v=>v==null?'none':v>=85?'b4':v>=70?'b3':v>=50?'b2':'b1';
 const wrap=el('div','tablewrap'),tb=el('table','heat'),hr=el('tr');hr.append(el('th','','Staff'));AREAS.forEach(a=>hr.append(el('th','',a.n)));hr.append(el('th','','Average'));tb.append(add(el('thead'),hr));
 const body=el('tbody');
 const cell=v=>el('td',band(v),v==null?'–':String(v));
 const mean=a=>{const d=a.filter(v=>v!=null);return d.length?Math.round(d.reduce((x,y)=>x+y,0)/d.length):null};
 rows.forEach(r=>{const tr=el('tr',r.me?'me':'');tr.append(add(el('th'),el('div','',r.n),el('div','small mute',r.r)));r.s.forEach(v=>tr.append(cell(v)));tr.append(cell(mean(r.s)));body.append(tr)});
 const avgs=AREAS.map((a,i)=>mean(TEAM.map(r=>r.s[i])));
 const tr=el('tr','total');tr.append(el('th','','Team average'));avgs.forEach(v=>tr.append(cell(v)));tr.append(cell(mean(avgs)));body.append(tr);
 tb.append(body);wrap.append(tb);box.append(wrap);
 const key=el('div','chips key');[['b1','Under 50'],['b2','50 to 69'],['b3','70 to 84'],['b4','85 and above']].forEach(([c,t])=>key.append(el('span','swatch '+c,t)));box.append(key);
 const low=avgs.indexOf(Math.min(...avgs)),under=TEAM.filter(r=>r.s[low]<70);
 const flagged=Object.entries(prog.items).filter(([,v])=>v.tries>=3).map(([k])=>{const [t,id]=k.split(':');return ((t==='c'?COURSES:PRODUCTS).find(x=>x.id===id)||{}).name});
 const course=COURSES.find(c=>c.area===AREAS[low].id);
 add(box,add(el('div','mgr'),el('b','','Where to focus: '),document.createTextNode(AREAS[low].n+' is the weakest skill (team average '+avgs[low]+'). '+under.length+' of '+TEAM.length+' staff are under 70: '+under.map(r=>r.n).join(', ').replace(/\.?$/,'.')+(course?' Suggested action: assign "'+course.name+'" this week.':''))));
 if(flagged.length)box.append(add(el('div','banner flag'),el('b','','Needs one to one coaching: '),document.createTextNode('You, after three tries on '+flagged.join(', ')+'.')));
 const act=el('div','row');act.style.marginTop='16px';
 const reset=btn('Reset my results','',()=>{if(reset.dataset.sure){resetProgress();go({...view})}else{reset.dataset.sure='1';reset.textContent='Tap again to clear all my results'}});
 box.append(el('p','note','Pass mark 70, up to three tries, then one to one coaching. Customer care checks are aligned to Bank Negara Malaysia\'s Fair Treatment of Financial Consumers outcomes, including vulnerable customers. This is a practice tool, not a certification.'));
 add(act,btn('Back to playbook','primary',()=>go({v:'home'})),reset);box.append(act);
}
render();

}
