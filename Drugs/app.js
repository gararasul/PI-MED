"use strict";

const SOURCE_LIBRARY = [
  {
    label: "DailyMed: Acetaminophen OTC tablet label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bbc48c9e-7eb8-2c67-e053-2a95a90a8552",
    note: "Drug Facts, uses, warnings, adult maximum warnings."
  },
  {
    label: "DailyMed: Children's acetaminophen suspension label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=46d9d8cd-e3db-492c-9386-7e8255beff64",
    note: "Pediatric suspension strength and weight chart."
  },
  {
    label: "DailyMed: Ibuprofen suspension label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=07f01136-4649-4c5d-93c5-a8a7dbced9a1",
    note: "Pediatric fever and analgesia mg/kg dosing."
  },
  {
    label: "FDA: NSAIDs in pregnancy at 20 weeks or later",
    url: "https://www.fda.gov/drugs/drug-safety-and-availability/fda-recommends-avoiding-use-nsaids-pregnancy-20-weeks-or-later-because-they-can-result-low-amniotic",
    note: "Avoid NSAIDs at 20 weeks or later unless advised."
  },
  {
    label: "DailyMed: Cetirizine OTC label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=214936a2-adc4-422a-a8fe-4c3ce9e01f36",
    note: "Allergy uses, adult dose, renal/liver cautions, pregnancy text."
  },
  {
    label: "DailyMed: Loratadine OTC label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=04a49370-7617-4097-9921-75cbd9fc4420",
    note: "Allergy uses and 24-hour directions."
  },
  {
    label: "DailyMed: Diphenhydramine OTC label",
    url: "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=365bb414-8425-a900-e063-6394a90aa887",
    note: "Sedating antihistamine uses, warnings, pregnancy text, and dose directions."
  },
  {
    label: "FDA: Pregnancy and Lactation Labeling Rule",
    url: "https://www.fda.gov/drugs/labeling/questions-and-answers-pregnancy-and-lactation-labeling-rule",
    note: "Pregnancy letter categories were removed because they are too simplistic."
  },
  {
    label: "FDA: Prilosec OTC omeprazole information",
    url: "https://www.fda.gov/about-fda/about-center-drug-evaluation-and-research/prilosec-otc-omeprazole-information",
    note: "14-day OTC course for frequent heartburn."
  },
  {
    label: "DailyMed: Loperamide OTC label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=237b845b-0f02-410d-9750-c95123e6142d",
    note: "Diarrhea use, red flags, adult and child dosing chart."
  },
  {
    label: "FDA: Loperamide heart risk information",
    url: "https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/loperamide-marketed-imodium-d-information",
    note: "Approved adult daily maximums and cardiac risk warning."
  },
  {
    label: "MSF: Oral rehydration salts",
    url: "https://medicalguidelines.msf.org/en/viewport/EssDr/english/oral-rehydration-salts-ors-16684387.html",
    note: "WHO treatment plans for ORS use."
  },
  {
    label: "MedlinePlus: Diarrhea",
    url: "https://medlineplus.gov/diarrhea.html",
    note: "Dehydration and referral guidance for adults and children."
  },
  {
    label: "DailyMed: Hydrocortisone 1% cream label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=141aa2a7-8789-1127-e063-6294a90a2d23",
    note: "Topical anti-itch uses and age directions."
  },
  {
    label: "DailyMed: Clotrimazole 1% cream label",
    url: "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cdb619ea-29a3-4c17-a6ec-8ff0b2f31ab4",
    note: "Athlete's foot, jock itch, ringworm directions and stop criteria."
  },
  {
    label: "DailyMed: Calcium carbonate antacid label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=24cec2bc-cf12-b513-e063-6394a90a9447",
    note: "Antacid directions, prescription-drug interaction warning, pregnancy limit."
  },
  {
    label: "DailyMed: Naproxen sodium OTC label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1fde52e7-7a7f-40e8-e063-6394a90a922a",
    note: "NSAID pain/fever uses, 12-hour directions, pregnancy warning."
  },
  {
    label: "DailyMed: Aspirin OTC label",
    url: "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e8c87ccb-8c0c-7830-e053-2995a90a88b7",
    note: "Pain/fever uses, Reye syndrome warning, NSAID cautions."
  },
  {
    label: "DailyMed: Famotidine OTC label",
    url: "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=27314f55-5e31-703c-b98c-ec89bf308472",
    note: "Heartburn relief/prevention directions and alarm-symptom warnings."
  },
  {
    label: "DailyMed: Simethicone chewable label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2a82a06d-7511-4fc0-b182-9c1774b2af48",
    note: "Antigas use and adult/child 12 years directions."
  },
  {
    label: "DailyMed: Polyethylene glycol 3350 label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5aba6bb1-d25d-4901-8e9c-4cd4a3a06471",
    note: "Osmotic laxative use, adult dose, kidney and pregnancy warnings."
  },
  {
    label: "DailyMed: Bisacodyl delayed-release label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a82d21a9-1c40-447d-a880-4804e889459a",
    note: "Stimulant laxative directions and antacid/milk separation warning."
  },
  {
    label: "DailyMed: Fexofenadine OTC label",
    url: "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d7fe71e4-aada-40f5-86a8-bf0d7eb9b851",
    note: "Allergy directions and fruit juice/antacid interaction warnings."
  },
  {
    label: "DailyMed: Pseudoephedrine label",
    url: "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3b5c81b7-7464-129f-e063-6294a90a48c0",
    note: "Nasal decongestant directions and cardiovascular cautions."
  },
  {
    label: "DailyMed: Guaifenesin ER label",
    url: "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=fd913bc8-9e1e-3a63-e053-6394a90a34fb",
    note: "Expectorant use and chronic cough referral warnings."
  },
  {
    label: "DailyMed: Dextromethorphan label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a43d59f9-3a6c-4a7c-b98d-b86d6035f716",
    note: "Cough suppressant directions and MAOI contraindication."
  },
  {
    label: "DailyMed: Oxymetazoline nasal spray label",
    url: "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1dd36aa7-f085-4350-8cf2-f9fa29b583e4",
    note: "Nasal decongestant directions and 3-day limit."
  },
  {
    label: "DailyMed: Saline nasal spray label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=06906744-49a5-4bab-8539-af2d235df9e8",
    note: "Sodium chloride 0.65% nasal moisture directions."
  },
  {
    label: "DailyMed: Terbinafine cream label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=222a461b-3f83-4e03-a7a1-9f695a5e5232",
    note: "Topical antifungal directions for athlete's foot, jock itch, ringworm."
  },
  {
    label: "DailyMed: Miconazole vaginal cream label",
    url: "https://www.dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=85a52081-d9cc-44f0-a8d3-851a45c4eb10&type=display",
    note: "Vaginal antifungal uses, first-episode and warfarin warnings."
  }
];

const BASE_DRUGS = [
  {
    id: "acetaminophen",
    name: "Acetaminophen",
    generic: "Paracetamol / acetaminophen",
    category: "Pain and fever",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings; verify local law and product strength.",
    tags: ["Analgesic", "Antipyretic", "Pediatric calculator"],
    uses: [
      "Temporary relief of minor aches and pains.",
      "Fever reduction.",
      "Pain from headache, sore throat, toothache, musculoskeletal pain, menstrual cramps, common cold, or flu symptoms."
    ],
    forms: [
      "Tablet and caplet: commonly 325 mg, 500 mg, or 650 mg extended release.",
      "Oral suspension: commonly 160 mg per 5 mL.",
      "Suppository and IV forms exist; use product-specific labeling."
    ],
    adultDose: {
      summary: "Common adult oral dosing is 325 to 650 mg every 4 to 6 hours or 1,000 mg every 6 hours as needed. Keep total acetaminophen from all products within the product label limit and never exceed 4,000 mg/day without a prescriber.",
      max: "Many OTC labels cap the specific product at 3,250 mg/day; all-source maximum warning is 4,000 mg/day.",
      notes: [
        "Screen for duplicate acetaminophen in cold/flu, opioid-combination, and prescription products.",
        "Use lower maximums or refer for liver disease, heavy alcohol use, frailty, or chronic use."
      ]
    },
    pediatric: {
      summary: "Use weight first when possible. Common single-dose range is 10 to 15 mg/kg per dose every 4 to 6 hours, with no more than 5 doses in 24 hours. Children under 2 years require prescriber direction on OTC labels.",
      calculator: {
        doseMgKg: 15,
        intervalHours: 6,
        maxDailyMgKg: 75,
        maxDailyMgAbsolute: 3750,
        maxSingleMg: 750,
        concentrationMgPer5Ml: 160,
        minAgeMonths: 24,
        referralAgeText: "Under 2 years: ask a doctor or pediatric prescriber."
      },
      cautions: [
        "Use the supplied oral syringe or dosing cup.",
        "Avoid if the child is already receiving another acetaminophen-containing medicine.",
        "Urgent poison-center contact is needed for suspected overdose, even if symptoms are absent."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding. If selected, use the lowest effective dose for the shortest practical time and verify the current product label."
    },
    interactions: [
      {
        with: "Warfarin",
        terms: ["warfarin", "coumadin"],
        severity: "moderate",
        note: "Repeated or high-dose use may increase INR/bleeding risk; monitor and coordinate with prescriber."
      },
      {
        with: "Alcohol or liver-toxic medicines",
        terms: ["alcohol", "isoniazid", "rifampin", "carbamazepine", "phenytoin"],
        severity: "moderate",
        note: "Higher hepatic risk; reduce dose or refer when risk factors are present."
      }
    ],
    contraindications: [
      "Known hypersensitivity to acetaminophen.",
      "Severe hepatic impairment or active severe liver disease unless prescriber-directed."
    ],
    counseling: [
      "Check every medicine label for acetaminophen, APAP, paracetamol, or PCM.",
      "Do not exceed the daily maximum.",
      "Seek care for fever lasting more than 3 days, severe sore throat, rash, persistent pain, or overdose concern."
    ],
    redFlags: [
      "Infant younger than 3 months with fever.",
      "Fever with stiff neck, confusion, dehydration, rash, breathing difficulty, or persistent vomiting.",
      "Suspected overdose or accidental double dosing."
    ],
    references: ["DailyMed: Acetaminophen OTC tablet label", "DailyMed: Children's acetaminophen suspension label"]
  },
  {
    id: "ibuprofen",
    name: "Ibuprofen",
    generic: "Ibuprofen",
    category: "Pain and fever",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for short-term pain/fever; verify local law and patient risk.",
    tags: ["NSAID", "Analgesic", "Antipyretic", "Pediatric calculator", "Pregnancy caution"],
    uses: [
      "Short-term relief of minor aches and pains.",
      "Fever reduction.",
      "Inflammatory pain such as dental pain, dysmenorrhea, sprain, or minor arthritis symptoms when appropriate."
    ],
    forms: [
      "Tablet/caplet: commonly 200 mg OTC; higher strengths may be prescription.",
      "Oral suspension: commonly 100 mg per 5 mL.",
      "Chewable tablets and drops exist; confirm concentration before dosing."
    ],
    adultDose: {
      summary: "OTC adult dosing commonly uses 200 to 400 mg every 4 to 6 hours as needed. Do not exceed 1,200 mg/day OTC unless directed by a prescriber.",
      max: "Prescription maximums are higher but require prescriber oversight.",
      notes: [
        "Take with food or milk if stomach upset occurs.",
        "Avoid combining multiple NSAIDs."
      ]
    },
    pediatric: {
      summary: "For children 6 months and older, fever dosing is commonly 5 mg/kg if temperature is lower, or 10 mg/kg if higher; pain dosing is often 10 mg/kg every 6 to 8 hours. Maximum daily dose is 40 mg/kg/day.",
      calculator: {
        doseMgKg: 10,
        intervalHours: 8,
        maxDailyMgKg: 40,
        maxDailyMgAbsolute: 2400,
        maxSingleMg: 400,
        concentrationMgPer5Ml: 100,
        minAgeMonths: 6,
        referralAgeText: "Under 6 months: do not supply without prescriber direction."
      },
      cautions: [
        "Avoid in dehydration, persistent vomiting, kidney disease, or history of NSAID allergy.",
        "Use weight-based dose and the device supplied with the product.",
        "Refer if fever persists, child is very unwell, or symptoms suggest serious infection."
      ]
    },
    pregnancy: {
      level: "avoid",
      summary: "Avoid NSAIDs at 20 weeks gestation or later unless specifically advised by a health professional; avoid after 30 weeks because of fetal risks. Ask a health professional before any pregnancy or breastfeeding use."
    },
    interactions: [
      {
        with: "Anticoagulants and antiplatelets",
        terms: ["warfarin", "apixaban", "rivaroxaban", "dabigatran", "clopidogrel", "aspirin"],
        severity: "high",
        note: "Increased bleeding and GI injury risk; refer unless prescriber has planned combination."
      },
      {
        with: "ACE inhibitor/ARB plus diuretic",
        terms: ["lisinopril", "enalapril", "losartan", "valsartan", "furosemide", "hydrochlorothiazide", "diuretic"],
        severity: "moderate",
        note: "Kidney injury risk is higher, especially dehydration or older age."
      },
      {
        with: "Steroids or SSRIs",
        terms: ["prednisone", "dexamethasone", "sertraline", "fluoxetine", "citalopram", "escitalopram"],
        severity: "moderate",
        note: "GI bleeding risk may increase."
      }
    ],
    contraindications: [
      "NSAID allergy, aspirin-sensitive asthma, active GI bleeding or ulcer without medical advice.",
      "Severe kidney disease, severe heart failure, high-risk anticoagulation, or late pregnancy."
    ],
    counseling: [
      "Use the lowest effective dose for the shortest time.",
      "Take with food if dyspepsia occurs.",
      "Stop and seek care for black stool, vomiting blood, chest pain, shortness of breath, facial swelling, or severe rash."
    ],
    redFlags: [
      "Pregnancy at 20 weeks or later.",
      "Dehydrated child, kidney disease, anticoagulant use, ulcer bleeding history.",
      "Severe headache, neck stiffness, chest pain, trauma, or fever in a very young infant."
    ],
    references: ["DailyMed: Ibuprofen suspension label", "FDA: NSAIDs in pregnancy at 20 weeks or later"]
  },
  {
    id: "cetirizine",
    name: "Cetirizine",
    generic: "Cetirizine hydrochloride",
    category: "Allergy",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for allergic rhinitis/urticaria symptoms; verify local law.",
    tags: ["Antihistamine", "24 hour", "Sedation caution"],
    uses: [
      "Temporary relief of hay fever and upper respiratory allergy symptoms.",
      "Runny nose, sneezing, itchy/watery eyes, and itchy nose or throat.",
      "May help uncomplicated hives or itching when no anaphylaxis signs are present."
    ],
    forms: [
      "Tablet: 5 mg or 10 mg.",
      "Chewable tablet and oral solution may be available.",
      "Combination products with decongestants require additional screening."
    ],
    adultDose: {
      summary: "Adults and children 6 years and older: 5 to 10 mg once daily depending on symptom severity. Do not exceed 10 mg in 24 hours unless directed.",
      max: "10 mg/day for typical OTC use.",
      notes: [
        "Older adults and patients with liver or kidney disease should ask a doctor for dose choice.",
        "Drowsiness can occur even though it is less sedating than older antihistamines."
      ]
    },
    pediatric: {
      summary: "Children 6 years and older may use 5 to 10 mg once daily per many OTC labels. Under 6 years: ask a doctor or use an age-appropriate product label.",
      calculator: null,
      cautions: [
        "Avoid duplicate antihistamines.",
        "Check school/daytime sedation impact."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "OTC labels advise asking a health professional before use in pregnancy. Some labels state breastfeeding is not recommended; verify product label and patient context."
    },
    interactions: [
      {
        with: "Alcohol, sedatives, tranquilizers",
        terms: ["alcohol", "diazepam", "lorazepam", "alprazolam", "zolpidem", "opioid", "morphine", "codeine", "tramadol"],
        severity: "moderate",
        note: "Additive drowsiness, psychomotor impairment, and fall risk."
      }
    ],
    contraindications: [
      "Allergy to cetirizine, levocetirizine, hydroxyzine, or ingredients."
    ],
    counseling: [
      "Avoid alcohol if drowsy.",
      "Use caution driving or operating machinery until response is known.",
      "Refer for wheezing, facial/tongue swelling, widespread rapidly progressing hives, or suspected anaphylaxis."
    ],
    redFlags: [
      "Breathing difficulty, swelling of lips/tongue/throat, hypotension, or collapse.",
      "Eye pain, purulent discharge, or vision change.",
      "Symptoms linked to a new medicine with fever, rash, or mucosal lesions."
    ],
    references: ["DailyMed: Cetirizine OTC label"]
  },
  {
    id: "loratadine",
    name: "Loratadine",
    generic: "Loratadine",
    category: "Allergy",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for allergic rhinitis; verify local law.",
    tags: ["Antihistamine", "Non-drowsy", "24 hour"],
    uses: [
      "Temporary relief of hay fever and upper respiratory allergy symptoms.",
      "Runny nose, sneezing, itchy/watery eyes, and itchy nose or throat."
    ],
    forms: [
      "Tablet: 10 mg.",
      "Orally disintegrating tablets, chewables, and syrup may be available.",
      "Combination decongestant products require blood pressure and contraindication screening."
    ],
    adultDose: {
      summary: "Adults and children 6 years and older: 10 mg once daily. Do not exceed 10 mg in 24 hours unless directed.",
      max: "10 mg/day for typical OTC use.",
      notes: [
        "Liver or kidney disease: ask a doctor for adjusted interval or dose.",
        "Usually less sedating, but excess dosing may cause drowsiness."
      ]
    },
    pediatric: {
      summary: "Children 6 years and older: 10 mg once daily on many OTC tablet labels. Under 6 years: ask a doctor or use an age-appropriate label.",
      calculator: null,
      cautions: [
        "Choose liquid or chewable product only when concentration and age directions are clear."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [
      {
        with: "Strong CYP3A4/CYP2D6 inhibitors",
        terms: ["ketoconazole", "erythromycin", "clarithromycin", "cimetidine"],
        severity: "low",
        note: "May increase loratadine exposure; usually modest but use caution in hepatic impairment."
      }
    ],
    contraindications: [
      "Allergy to loratadine or product ingredients."
    ],
    counseling: [
      "Use once daily; do not double dose for missed doses.",
      "Refer if symptoms persist despite correct use or if infection signs are present."
    ],
    redFlags: [
      "Anaphylaxis signs.",
      "Severe sinus pain, high fever, purulent discharge, or symptoms lasting more than 10 days with worsening."
    ],
    references: ["DailyMed: Loratadine OTC label"]
  },
  {
    id: "diphenhydramine",
    name: "Diphenhydramine",
    generic: "Diphenhydramine hydrochloride",
    category: "Allergy",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings with sedation and anticholinergic screening; verify local law.",
    tags: ["Sedating antihistamine", "Night use", "Fall risk"],
    uses: [
      "Temporary relief of allergy symptoms such as runny nose, sneezing, itchy/watery eyes, and itchy throat/nose.",
      "Some products are labeled as nighttime sleep aids; avoid using it to sedate a child."
    ],
    forms: [
      "Capsule/tablet: commonly 25 mg or 50 mg.",
      "Liquid and topical products exist; avoid duplicate diphenhydramine across routes unless label-directed."
    ],
    adultDose: {
      summary: "For many allergy capsules: 25 to 50 mg every 4 to 6 hours as needed. Do not exceed label maximum; many labels limit to 6 doses in 24 hours.",
      max: "Product-specific; commonly no more than 300 mg/day for 50 mg six-dose labels.",
      notes: [
        "Avoid routine use in older adults when safer alternatives are suitable.",
        "Marked drowsiness and impaired driving can occur."
      ]
    },
    pediatric: {
      summary: "Do not use to make a child sleepy. Pediatric use depends on product and age; many adult capsules are for 12 years and older. Refer or use pediatric-labeled product only.",
      calculator: null,
      cautions: [
        "Excitability may occur in children.",
        "Avoid with other sedating antihistamines or cough/cold combinations."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [
      {
        with: "Alcohol, sedatives, opioids, sleep medicines",
        terms: ["alcohol", "benzodiazepine", "diazepam", "lorazepam", "alprazolam", "zolpidem", "opioid", "morphine", "codeine", "tramadol", "oxycodone"],
        severity: "high",
        note: "Additive CNS depression, impaired driving, respiratory risk, falls, and confusion."
      },
      {
        with: "Anticholinergic medicines",
        terms: ["oxybutynin", "amitriptyline", "nortriptyline", "benztropine", "cyclobenzaprine"],
        severity: "moderate",
        note: "Additive dry mouth, urinary retention, constipation, blurred vision, and delirium risk."
      }
    ],
    contraindications: [
      "Use with another diphenhydramine product.",
      "Use to sedate a child.",
      "Caution or referral for glaucoma, urinary retention/prostate enlargement, chronic lung disease, older age, or high fall risk."
    ],
    counseling: [
      "Do not drive, drink alcohol, or combine with sedatives.",
      "May cause dry mouth, constipation, blurred vision, urinary retention, or next-day impairment.",
      "Choose a less sedating antihistamine for daytime allergy symptoms when appropriate."
    ],
    redFlags: [
      "Anaphylaxis signs need emergency care, not oral antihistamine alone.",
      "Confusion, severe drowsiness, palpitations, urinary retention, or overdose."
    ],
    references: ["DailyMed: Diphenhydramine OTC label"]
  },
  {
    id: "omeprazole",
    name: "Omeprazole OTC",
    generic: "Omeprazole delayed-release",
    category: "Gastrointestinal",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for frequent heartburn in adults; verify local law and red flags.",
    tags: ["PPI", "Heartburn", "14 day course"],
    uses: [
      "Frequent heartburn occurring 2 or more days per week.",
      "Not for immediate relief of occasional heartburn."
    ],
    forms: [
      "Delayed-release tablet: commonly 20 mg OTC.",
      "Prescription capsules, packets, and higher/different regimens exist for diagnosed conditions."
    ],
    adultDose: {
      summary: "Adults 18 years and older: 20 mg once daily before eating in the morning for 14 days. Do not use more than 14 days or more often than every 4 months unless directed.",
      max: "One 20 mg OTC tablet daily during a 14-day course.",
      notes: [
        "Full effect may take 1 to 4 days.",
        "Swallow delayed-release tablets whole unless the product label says otherwise."
      ]
    },
    pediatric: {
      summary: "Children under 18 years with heartburn should be assessed by a doctor; OTC heartburn in children may signal another condition.",
      calculator: null,
      cautions: [
        "Do not manage persistent pediatric reflux symptoms as OTC self-care without clinical evaluation."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [
      {
        with: "Clopidogrel",
        terms: ["clopidogrel", "plavix"],
        severity: "high",
        note: "Omeprazole can reduce clopidogrel activation; refer to prescriber for acid-suppression choice."
      },
      {
        with: "Warfarin or narrow-index medicines",
        terms: ["warfarin", "phenytoin", "diazepam", "digoxin", "tacrolimus"],
        severity: "moderate",
        note: "May alter exposure or monitoring needs."
      },
      {
        with: "pH-dependent absorption medicines",
        terms: ["ketoconazole", "itraconazole", "erlotinib", "iron"],
        severity: "moderate",
        note: "Reduced absorption is possible when gastric acidity is suppressed."
      }
    ],
    contraindications: [
      "Allergy to omeprazole or other proton-pump inhibitors.",
      "Alarm symptoms such as trouble swallowing, vomiting blood, black stools, unexplained weight loss, or chest pain."
    ],
    counseling: [
      "Take before food in the morning every day for the course.",
      "Do not use as immediate rescue for occasional heartburn.",
      "Lifestyle measures can reduce recurrence: avoid trigger meals, late meals, smoking, and excess alcohol."
    ],
    redFlags: [
      "Heartburn with sweating, chest pain, shoulder/jaw pain, shortness of breath, or dizziness.",
      "Trouble swallowing, vomiting blood, black stools, unexplained weight loss.",
      "Symptoms lasting more than 14 days or returning before 4 months."
    ],
    references: ["FDA: Prilosec OTC omeprazole information"]
  },
  {
    id: "loperamide",
    name: "Loperamide",
    generic: "Loperamide hydrochloride",
    category: "Gastrointestinal",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for short-term non-bloody diarrhea; verify local law and red flags.",
    tags: ["Antidiarrheal", "Traveler diarrhea", "Heart warning"],
    uses: [
      "Control of diarrhea symptoms, including travelers' diarrhea.",
      "Use with oral fluids to prevent dehydration."
    ],
    forms: [
      "Caplet/tablet: 2 mg.",
      "Oral solution forms exist; dosing device and concentration must match the product."
    ],
    adultDose: {
      summary: "Adults and children 12 years and older on many OTC labels: 4 mg after the first loose stool, then 2 mg after each subsequent loose stool. Do not exceed 8 mg/day OTC.",
      max: "FDA lists adult maximum approved daily dose as 8 mg/day OTC and 16 mg/day prescription.",
      notes: [
        "Stop and refer if diarrhea lasts more than 2 days, symptoms worsen, or abdominal swelling occurs.",
        "Hydration is the priority."
      ]
    },
    pediatric: {
      summary: "OTC tablet labels dose by weight/age for 6 to 11 years and say not to use under 2 years. Many cases in young children require medical advice; prioritize ORS and referral for dehydration risk.",
      calculator: null,
      cautions: [
        "Children under 2 years: do not use.",
        "Children 2 to 5 years: ask a doctor on many labels.",
        "Avoid in bloody diarrhea, fever, mucus in stool, suspected bacterial dysentery, or C. difficile."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [
      {
        with: "CYP/P-gp inhibitors or QT-risk medicines",
        terms: ["clarithromycin", "erythromycin", "ketoconazole", "itraconazole", "ritonavir", "quinidine", "amiodarone", "sotalol"],
        severity: "high",
        note: "Can increase loperamide exposure or arrhythmia risk; refer when clinically relevant."
      }
    ],
    contraindications: [
      "Bloody or black stool, fever, mucus in stool, abdominal swelling, abnormal heart rhythm history, or severe liver disease without medical advice.",
      "Use above labeled dose."
    ],
    counseling: [
      "Drink clear fluids or ORS.",
      "Do not exceed the dose on the label.",
      "Stop and seek care if diarrhea lasts more than 2 days or dehydration signs appear."
    ],
    redFlags: [
      "Blood or pus in stool, black stool, high fever, severe abdominal pain, dehydration.",
      "Infant or frail older adult with diarrhea.",
      "Recent antibiotic use or suspected C. difficile."
    ],
    references: ["DailyMed: Loperamide OTC label", "FDA: Loperamide heart risk information"]
  },
  {
    id: "ors",
    name: "Oral Rehydration Salts",
    generic: "WHO oral rehydration salts / ORS",
    category: "Gastrointestinal",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply; verify preparation instructions and dehydration severity.",
    tags: ["Hydration", "Children", "Pregnancy compatible"],
    uses: [
      "Prevention and treatment of dehydration from acute diarrhea, vomiting, or cholera when oral rehydration is appropriate.",
      "First-line supportive care for many uncomplicated diarrhea cases."
    ],
    forms: [
      "Powder sachet intended for dilution in a specified volume, commonly 1 liter of clean water.",
      "Ready-to-drink oral rehydration solution."
    ],
    adultDose: {
      summary: "For prevention of dehydration: adults and children over 10 years commonly use 200 to 400 mL after each loose stool, guided by thirst and clinical status.",
      max: "No fixed maximum for plan A; reassess hydration status and refer severe dehydration.",
      notes: [
        "Prepared ORS should match the sachet's water volume exactly.",
        "Use within the product's recommended time after mixing, commonly within 24 hours."
      ]
    },
    pediatric: {
      summary: "Plan A prevention: under 24 months 50 to 100 mL after each loose stool; 2 to 10 years 100 to 200 mL after each loose stool. Moderate dehydration needs a weight/age-based plan and reassessment.",
      calculator: {
        doseMgKg: null,
        intervalHours: null,
        maxDailyMgKg: null,
        maxDailyMgAbsolute: null,
        maxSingleMg: null,
        concentrationMgPer5Ml: null,
        minAgeMonths: 0,
        referralAgeText: "Any infant with dehydration signs needs urgent clinical assessment.",
        ors: true
      },
      cautions: [
        "If vomiting occurs, pause briefly and restart with small frequent sips.",
        "Do not mix with less water to make it stronger.",
        "Severe dehydration requires urgent care."
      ]
    },
    pregnancy: {
      level: "compatible",
      summary: "ORS has no pregnancy or breastfeeding contraindication in the MSF guideline; assess the cause and severity of fluid loss."
    },
    interactions: [],
    contraindications: [
      "Severe dehydration, altered consciousness, shock, or inability to drink safely requires urgent referral.",
      "Do not use incorrectly mixed concentrated solution."
    ],
    counseling: [
      "Mix the full sachet with the exact labeled volume of safe water.",
      "Continue feeding or breastfeeding when appropriate.",
      "Avoid high-sugar drinks for children with diarrhea."
    ],
    redFlags: [
      "No urine, lethargy, sunken eyes, very dry mouth, blood in stool, persistent vomiting, severe pain, or high fever.",
      "Diarrhea more than 24 hours in a young child or more than 2 days in an adult."
    ],
    references: ["MSF: Oral rehydration salts", "MedlinePlus: Diarrhea"]
  },
  {
    id: "hydrocortisone",
    name: "Hydrocortisone 1% Cream",
    generic: "Hydrocortisone topical 1%",
    category: "Dermatology",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for minor inflammatory itch/rash; verify local law.",
    tags: ["Topical steroid", "Anti-itch", "Short course"],
    uses: [
      "Temporary relief of itching with minor skin irritation, inflammation, and rashes.",
      "Examples include eczema flares, insect bites, poison ivy/oak/sumac, soaps, detergents, cosmetics, jewelry, seborrheic dermatitis, psoriasis, and external anal/genital itch when label-appropriate."
    ],
    forms: [
      "Cream, ointment, lotion: commonly 0.5% or 1% OTC.",
      "Higher-potency topical steroids are prescription or protocol-dependent."
    ],
    adultDose: {
      summary: "Apply a thin layer to the affected area up to 3 to 4 times daily, depending on product label. Use for short duration and reassess if not improving.",
      max: "Do not use more often or longer than directed; many labels advise medical review if symptoms last more than 7 days or recur quickly.",
      notes: [
        "Avoid eyes and large areas unless clinician-directed.",
        "Do not use on infected, open, or undiagnosed rash without assessment."
      ]
    },
    pediatric: {
      summary: "Adults and children 2 years and older: apply to affected area not more than 3 to 4 times daily on many labels. Under 2 years: do not use unless directed by a doctor.",
      calculator: null,
      cautions: [
        "Avoid diaper rash unless doctor-directed.",
        "Use the smallest effective amount; children absorb proportionally more through skin."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding, especially for large areas, prolonged use, occlusion, or breast application."
    },
    interactions: [],
    contraindications: [
      "Fungal, bacterial, viral, or parasitic rash unless appropriate anti-infective plan exists.",
      "Eye use, diaper rash without medical advice, or allergy to product ingredients."
    ],
    counseling: [
      "Apply thinly and wash hands after use unless treating hands.",
      "Avoid occlusive dressings unless directed.",
      "Stop and refer if rash worsens, spreads, becomes painful, drains pus, or does not improve."
    ],
    redFlags: [
      "Facial swelling, rapidly spreading cellulitis, fever, severe pain, eye involvement.",
      "Rash in infant, immunocompromised patient, pregnancy with extensive rash, or suspected shingles."
    ],
    references: ["DailyMed: Hydrocortisone 1% cream label"]
  },
  {
    id: "clotrimazole",
    name: "Clotrimazole 1% Cream",
    generic: "Clotrimazole topical 1%",
    category: "Dermatology",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for typical superficial fungal infection; verify local law.",
    tags: ["Antifungal", "Athlete foot", "Ringworm"],
    uses: [
      "Treatment of most athlete's foot, jock itch, and ringworm.",
      "Relief of itching, burning, cracking, scaling, and discomfort linked to these fungal infections."
    ],
    forms: [
      "Topical cream 1%.",
      "Vaginal clotrimazole products have different labeling and triage requirements."
    ],
    adultDose: {
      summary: "Apply to affected area as product directs, commonly twice daily. Continue for the full labeled duration; athlete's foot and ringworm often require up to 4 weeks, jock itch up to 2 weeks.",
      max: "External use only; avoid eyes.",
      notes: [
        "Keep area clean and dry.",
        "Treat footwear/socks and hygiene contributors for tinea pedis."
      ]
    },
    pediatric: {
      summary: "Do not use on children under 2 years unless directed by a doctor.",
      calculator: null,
      cautions: [
        "Refer if infection is widespread, recurrent, painful, or involves scalp/nails."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before pregnancy or breastfeeding use, especially for vaginal symptoms or application near breast."
    },
    interactions: [],
    contraindications: [
      "Do not use in eyes.",
      "Do not self-treat children under 2 years."
    ],
    counseling: [
      "Continue treatment for the recommended duration even if symptoms improve early.",
      "Stop and refer if irritation occurs or no improvement by the label time frame.",
      "For vaginal symptoms, first episode, pregnancy, pelvic pain, fever, foul discharge, or recurrent infections require medical evaluation."
    ],
    redFlags: [
      "Diabetic foot infection, cellulitis, ulcers, nail/scalp involvement, immunocompromised patient.",
      "No improvement after 2 to 4 weeks depending on site."
    ],
    references: ["DailyMed: Clotrimazole 1% cream label"]
  },
  {
    id: "calcium-carbonate",
    name: "Calcium Carbonate Antacid",
    generic: "Calcium carbonate",
    category: "Gastrointestinal",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for occasional heartburn/acid indigestion; verify local law.",
    tags: ["Antacid", "Heartburn", "Pregnancy review"],
    uses: [
      "Relief of heartburn, acid indigestion, sour stomach, and upset stomach associated with these symptoms.",
      "Occasional symptoms without alarm features."
    ],
    forms: [
      "Chewable tablets: commonly 500 mg, 750 mg, or 1000 mg calcium carbonate.",
      "Liquid antacid combinations may contain magnesium or aluminum and have different cautions."
    ],
    adultDose: {
      summary: "Chew 2 to 3 tablets as symptoms occur for many 1000 mg products, or follow the exact product label. Do not exceed the labeled 24-hour maximum.",
      max: "Product-specific. Some 1000 mg labels limit to 7 tablets/24 hours, or 5 tablets/24 hours if pregnant.",
      notes: [
        "Chew or crush completely before swallowing.",
        "Do not use maximum dosage for more than 2 weeks unless directed."
      ]
    },
    pediatric: {
      summary: "Many antacid labels are for adults and children 12 years and older; children under 12 should consult a doctor.",
      calculator: null,
      cautions: [
        "Persistent pediatric abdominal pain, vomiting, or reflux needs assessment."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Many labels include a lower maximum during pregnancy and advise health professional review. Avoid excessive total calcium intake and separate from iron when relevant."
    },
    interactions: [
      {
        with: "Prescription medicines affected by antacids",
        terms: ["levothyroxine", "tetracycline", "doxycycline", "ciprofloxacin", "levofloxacin", "iron", "bisphosphonate", "alendronate"],
        severity: "moderate",
        note: "Calcium can bind or reduce absorption; separate dosing and verify drug-specific instructions."
      }
    ],
    contraindications: [
      "History of kidney stones or kidney disease without medical advice.",
      "Hypercalcemia or use beyond label maximum."
    ],
    counseling: [
      "Separate from interacting medicines as directed.",
      "Refer if symptoms persist more than 2 weeks or require frequent antacid use.",
      "Avoid excessive use with calcium supplements unless total intake is checked."
    ],
    redFlags: [
      "Chest pain, shortness of breath, sweating, jaw/arm pain, vomiting blood, black stools.",
      "Unexplained weight loss, trouble swallowing, persistent vomiting, severe abdominal pain."
    ],
    references: ["DailyMed: Calcium carbonate antacid label"]
  },
  {
    id: "naproxen",
    name: "Naproxen Sodium",
    generic: "Naproxen sodium 220 mg",
    category: "Pain and fever",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for short-term pain/fever in adults and children 12 years and older; verify local law and NSAID risk.",
    tags: ["NSAID", "12 hour", "Pregnancy caution"],
    uses: [
      "Temporary relief of minor aches and pains such as arthritis pain, muscular aches, backache, menstrual cramps, headache, toothache, and common-cold pain.",
      "Temporary fever reduction."
    ],
    forms: [
      "Tablet/caplet: commonly naproxen sodium 220 mg, equivalent to naproxen 200 mg.",
      "Prescription strengths and indications require prescriber oversight."
    ],
    adultDose: {
      summary: "Adults and children 12 years and older: 1 caplet every 8 to 12 hours while symptoms last. For the first dose, 2 caplets may be taken within the first hour on many OTC labels.",
      max: "Do not exceed the product label maximum, commonly 2 caplets in any 8 to 12 hours and 3 caplets in 24 hours.",
      notes: [
        "Use the smallest effective dose for the shortest time.",
        "Drink a full glass of water with each dose."
      ]
    },
    pediatric: {
      summary: "OTC naproxen sodium tablets are generally labeled for children 12 years and older. Children under 12 years: ask a doctor.",
      calculator: null,
      cautions: [
        "Avoid in dehydration, kidney disease, NSAID allergy, or active GI bleeding risk.",
        "Do not combine with ibuprofen, aspirin analgesic doses, or other NSAIDs unless prescriber-directed."
      ]
    },
    pregnancy: {
      level: "avoid",
      summary: "Ask a health professional before use in pregnancy or breastfeeding. Avoid NSAIDs at 20 weeks or later unless specifically directed by a doctor."
    },
    interactions: [
      {
        with: "Anticoagulants and antiplatelets",
        terms: ["warfarin", "apixaban", "rivaroxaban", "dabigatran", "clopidogrel", "aspirin"],
        severity: "high",
        note: "Higher bleeding and GI injury risk; refer unless the combination is prescriber-planned."
      },
      {
        with: "ACE inhibitor/ARB plus diuretic",
        terms: ["lisinopril", "enalapril", "losartan", "valsartan", "furosemide", "hydrochlorothiazide", "diuretic"],
        severity: "moderate",
        note: "Kidney injury risk is higher, especially with dehydration or older age."
      },
      {
        with: "Steroids or SSRIs",
        terms: ["prednisone", "dexamethasone", "sertraline", "fluoxetine", "citalopram", "escitalopram"],
        severity: "moderate",
        note: "GI bleeding risk may increase."
      }
    ],
    contraindications: [
      "Aspirin/NSAID allergy or asthma triggered by NSAIDs.",
      "Active stomach bleeding, ulcer disease without medical advice, severe kidney disease, severe heart failure, or late pregnancy."
    ],
    counseling: [
      "Avoid duplicate NSAIDs.",
      "Stop and seek care for black stool, vomiting blood, chest pain, shortness of breath, weakness on one side, slurred speech, swelling, or severe rash.",
      "Refer if pain lasts more than 10 days or fever lasts more than 3 days."
    ],
    redFlags: [
      "Pregnancy at 20 weeks or later.",
      "Anticoagulant use, ulcer bleeding history, kidney disease, uncontrolled blood pressure, or severe cardiovascular disease.",
      "Severe pain, neurologic symptoms, or fever with serious infection signs."
    ],
    references: ["DailyMed: Naproxen sodium OTC label", "FDA: NSAIDs in pregnancy at 20 weeks or later"]
  },
  {
    id: "aspirin",
    name: "Aspirin",
    generic: "Acetylsalicylic acid",
    category: "Pain and fever",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for adult pain/fever after careful bleeding, allergy, age, and pregnancy screening; verify local law.",
    tags: ["NSAID", "Antiplatelet", "Reye warning"],
    uses: [
      "Temporary relief of minor aches and pains such as headache, muscle pain, toothache, menstrual pain, common-cold pain, and minor arthritis pain.",
      "Temporary fever reduction."
    ],
    forms: [
      "Immediate-release tablet: commonly 325 mg.",
      "Enteric-coated and low-dose antiplatelet products exist; do not start cardioprotective aspirin without clinician direction."
    ],
    adultDose: {
      summary: "For adult pain/fever, many 325 mg labels use 1 to 2 tablets every 4 hours while symptoms last, with product-specific maximums.",
      max: "Follow the product label exactly; avoid chronic or high-dose use without prescriber oversight.",
      notes: [
        "Use with food or water if stomach upset occurs.",
        "Aspirin for heart attack/stroke prevention is a separate clinical decision."
      ]
    },
    pediatric: {
      summary: "Children and teenagers with or recovering from chickenpox or flu-like symptoms should not use aspirin because of Reye syndrome risk. Pediatric use requires clinician direction.",
      calculator: null,
      cautions: [
        "Do not supply for viral illness in children or teenagers.",
        "Use acetaminophen or ibuprofen only when age and clinical status are appropriate."
      ]
    },
    pregnancy: {
      level: "avoid",
      summary: "Ask a health professional before use in pregnancy or breastfeeding. NSAID warnings apply; aspirin also has bleeding and delivery-related concerns unless specifically prescribed."
    },
    interactions: [
      {
        with: "Anticoagulants and antiplatelets",
        terms: ["warfarin", "apixaban", "rivaroxaban", "dabigatran", "clopidogrel", "heparin"],
        severity: "high",
        note: "Bleeding risk can be clinically important; refer unless prescriber-directed."
      },
      {
        with: "Other NSAIDs",
        terms: ["ibuprofen", "naproxen", "diclofenac", "ketorolac"],
        severity: "moderate",
        note: "Higher GI bleeding and kidney risk; ibuprofen may also interfere with aspirin antiplatelet effect."
      },
      {
        with: "Methotrexate or valproate",
        terms: ["methotrexate", "valproate", "valproic acid"],
        severity: "moderate",
        note: "Potential toxicity or protein-binding concerns; refer for clinical review."
      }
    ],
    contraindications: [
      "Aspirin/NSAID allergy, aspirin-sensitive asthma, active bleeding, bleeding disorder, active ulcer disease without medical advice.",
      "Children or teenagers with chickenpox or flu-like symptoms."
    ],
    counseling: [
      "Avoid alcohol excess because stomach bleeding risk rises.",
      "Stop before surgery or dental procedures only if the prescriber advises; do not stop prescribed antiplatelet aspirin casually.",
      "Seek care for ringing ears, severe stomach pain, black stool, vomiting blood, or allergic reaction."
    ],
    redFlags: [
      "Child or teenager with viral symptoms.",
      "Anticoagulant use, history of GI bleeding, pregnancy, severe kidney disease, or uncontrolled asthma.",
      "Chest pain, stroke symptoms, severe headache, or trauma."
    ],
    references: ["DailyMed: Aspirin OTC label", "FDA: NSAIDs in pregnancy at 20 weeks or later"]
  },
  {
    id: "famotidine",
    name: "Famotidine",
    generic: "Famotidine 10 mg / 20 mg",
    category: "Gastrointestinal",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for heartburn relief/prevention in adults and children 12 years and older; verify local law and alarm symptoms.",
    tags: ["H2 blocker", "Heartburn", "Fast relief"],
    uses: [
      "Relieves heartburn associated with acid indigestion and sour stomach.",
      "Prevents meal-triggered heartburn when taken before food or drink that causes symptoms."
    ],
    forms: [
      "Tablet: commonly 10 mg and 20 mg OTC.",
      "Prescription forms and higher regimens are used for diagnosed acid-related disease."
    ],
    adultDose: {
      summary: "Adults and children 12 years and older: 10 mg or 20 mg with water to relieve symptoms, or 15 to 60 minutes before food/drink that causes heartburn. Follow product-specific maximums.",
      max: "Many OTC labels limit to 2 tablets in 24 hours and no more than 14 days unless directed.",
      notes: [
        "Do not use with other acid reducers unless prescriber-directed.",
        "Kidney disease requires medical advice."
      ]
    },
    pediatric: {
      summary: "OTC heartburn labels generally cover children 12 years and older. Children under 12 years: ask a doctor.",
      calculator: null,
      cautions: [
        "Persistent pediatric abdominal pain, reflux, vomiting, or poor growth requires medical review."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [
      {
        with: "Prescription medicines affected by acid reducers",
        terms: ["atazanavir", "rilpivirine", "ketoconazole", "itraconazole", "erlotinib", "dasatinib"],
        severity: "moderate",
        note: "Reduced absorption or loss of effect is possible for pH-dependent medicines; refer."
      }
    ],
    contraindications: [
      "Allergy to famotidine or other acid reducers.",
      "Trouble swallowing, vomiting blood, black/bloody stools, unexplained weight loss, or chest-pain symptoms."
    ],
    counseling: [
      "For prevention, take before the trigger meal or drink.",
      "Refer if heartburn continues, worsens, or requires use beyond 14 days.",
      "Emergency symptoms can mimic heartburn; screen chest pain carefully."
    ],
    redFlags: [
      "Chest pain with sweating, shortness of breath, dizziness, arm/neck/shoulder pain.",
      "Trouble swallowing, vomiting blood, black stools, unexplained weight loss.",
      "Heartburn over 3 months, frequent wheezing with heartburn, or kidney disease."
    ],
    references: ["DailyMed: Famotidine OTC label"]
  },
  {
    id: "simethicone",
    name: "Simethicone",
    generic: "Simethicone 80 mg / 125 mg",
    category: "Gastrointestinal",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for uncomplicated gas/bloating; verify local law and abdominal red flags.",
    tags: ["Antigas", "Bloating", "Low interaction"],
    uses: [
      "Relief of pressure, bloating, fullness, and discomfort commonly referred to as gas."
    ],
    forms: [
      "Chewable tablets: commonly 80 mg or 125 mg.",
      "Drops and softgels may be available; dose is product-specific."
    ],
    adultDose: {
      summary: "Adults and children 12 years and older: commonly 1 to 2 chewable tablets as needed after meals and at bedtime.",
      max: "Follow product label; many 125 mg products limit to 4 chewable tablets in 24 hours unless directed.",
      notes: [
        "Chew or crush chewable tablets completely before swallowing."
      ]
    },
    pediatric: {
      summary: "Children under 12 years: ask a doctor on many chewable tablet labels. Infant drops require infant-specific product directions.",
      calculator: null,
      cautions: [
        "Do not use gas symptoms to mask severe abdominal pain or obstruction symptoms."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Some labels advise asking a health professional before pregnancy or breastfeeding use; verify the exact product label."
    },
    interactions: [],
    contraindications: [
      "Suspected bowel obstruction, severe abdominal pain, persistent vomiting, or abdominal distension with inability to pass stool/gas requires referral."
    ],
    counseling: [
      "Use after meals and at bedtime when symptoms occur.",
      "Review diet triggers, swallowing air, carbonated drinks, and constipation.",
      "Refer persistent, severe, or unexplained symptoms."
    ],
    redFlags: [
      "Severe or localized abdominal pain, rigid abdomen, fever, persistent vomiting, black/bloody stool.",
      "New bloating with weight loss, anemia symptoms, pregnancy with severe abdominal pain, or inability to pass stool/gas."
    ],
    references: ["DailyMed: Simethicone chewable label"]
  },
  {
    id: "polyethylene-glycol",
    name: "Polyethylene Glycol 3350",
    generic: "PEG 3350 powder",
    category: "Gastrointestinal",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for occasional constipation in adults 17 years and older; verify local law and red flags.",
    tags: ["Osmotic laxative", "Constipation", "1 to 3 days"],
    uses: [
      "Relief of occasional constipation.",
      "Generally produces a bowel movement in 1 to 3 days."
    ],
    forms: [
      "Powder for solution: 17 g dose in cap or packet.",
      "Must be dissolved in a beverage before use."
    ],
    adultDose: {
      summary: "Adults and children 17 years and older: 17 g once daily, dissolved in 4 to 8 ounces of beverage, then drink.",
      max: "Do not take more than directed or use longer than 1 week unless advised by a doctor.",
      notes: [
        "Avoid in kidney disease unless supervised by a doctor.",
        "Loose, watery, or more frequent stools can occur."
      ]
    },
    pediatric: {
      summary: "Children 16 years and under: ask a doctor. Pediatric constipation dosing is clinician-directed, not OTC self-selection from this label.",
      calculator: null,
      cautions: [
        "Refer children with severe pain, vomiting, distension, blood in stool, poor growth, or chronic constipation."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [
      {
        with: "Prescription medicines",
        terms: ["prescription", "digoxin", "antiepileptic", "warfarin"],
        severity: "low",
        note: "Label advises asking a doctor or pharmacist if taking prescription drugs; diarrhea can affect absorption or hydration status."
      }
    ],
    contraindications: [
      "Allergy to polyethylene glycol.",
      "Kidney disease unless doctor-supervised.",
      "Nausea, vomiting, abdominal pain, sudden bowel habit change lasting more than 2 weeks, or IBS without medical advice."
    ],
    counseling: [
      "Dissolve fully in the labeled amount of beverage.",
      "Hydrate and review fiber/mobility when appropriate.",
      "Stop and refer for rectal bleeding, worsening abdominal symptoms, diarrhea, or need beyond 1 week."
    ],
    redFlags: [
      "Rectal bleeding, severe abdominal pain, persistent vomiting, bowel obstruction symptoms.",
      "Sudden change in bowel habits lasting more than 2 weeks.",
      "Unintentional weight loss, anemia symptoms, or constipation alternating with diarrhea."
    ],
    references: ["DailyMed: Polyethylene glycol 3350 label"]
  },
  {
    id: "bisacodyl",
    name: "Bisacodyl",
    generic: "Bisacodyl 5 mg delayed-release tablet",
    category: "Gastrointestinal",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for occasional constipation; verify local law and avoid chronic unsupervised use.",
    tags: ["Stimulant laxative", "Constipation", "6 to 12 hours"],
    uses: [
      "Relief of occasional constipation and irregularity.",
      "Generally produces bowel movement in 6 to 12 hours."
    ],
    forms: [
      "Delayed-release tablet: 5 mg.",
      "Suppository forms exist with different onset and directions."
    ],
    adultDose: {
      summary: "Adults and children 12 years and over: 1 to 3 tablets in a single daily dose with water.",
      max: "Do not take more than directed or use longer than 1 week unless advised by a doctor.",
      notes: [
        "Swallow delayed-release tablets whole.",
        "Do not take within 1 hour after antacid or milk."
      ]
    },
    pediatric: {
      summary: "Children 6 to under 12 years: 1 tablet in a single daily dose on many labels. Children under 6 years: ask a doctor.",
      calculator: null,
      cautions: [
        "Pediatric constipation with pain, vomiting, distension, blood, or chronic pattern needs assessment."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [
      {
        with: "Milk or antacids",
        terms: ["milk", "antacid", "calcium carbonate", "magnesium hydroxide", "aluminum hydroxide"],
        severity: "moderate",
        note: "Taking within 1 hour can disrupt delayed-release coating and increase cramping/irritation."
      },
      {
        with: "Diuretics or medicines affected by dehydration",
        terms: ["furosemide", "hydrochlorothiazide", "diuretic", "digoxin", "lithium"],
        severity: "low",
        note: "Excess laxative effect can disturb fluids/electrolytes; refer if frail or high-risk."
      }
    ],
    contraindications: [
      "Inability to swallow without chewing.",
      "Stomach pain, nausea, vomiting, or sudden bowel habit change lasting more than 2 weeks without medical advice."
    ],
    counseling: [
      "Take with a glass of water and swallow whole.",
      "Expect possible cramps or faintness.",
      "Stop and refer for rectal bleeding or failure to have bowel movement after use."
    ],
    redFlags: [
      "Rectal bleeding, severe abdominal pain, vomiting, fever, obstruction symptoms.",
      "Need for laxative longer than 1 week.",
      "Pregnancy with severe pain or dehydration."
    ],
    references: ["DailyMed: Bisacodyl delayed-release label"]
  },
  {
    id: "fexofenadine",
    name: "Fexofenadine",
    generic: "Fexofenadine hydrochloride",
    category: "Allergy",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for allergic rhinitis symptoms in adults and children 12 years and older; verify local law.",
    tags: ["Antihistamine", "Non-drowsy", "Fruit juice interaction"],
    uses: [
      "Temporary relief of runny nose, sneezing, itchy/watery eyes, and itching of the nose or throat due to hay fever or upper respiratory allergies."
    ],
    forms: [
      "Tablet/caplet: 60 mg or 180 mg depending on product.",
      "Oral suspension and ODT products may have different age directions."
    ],
    adultDose: {
      summary: "Adults and children 12 years and older: 180 mg with water once daily, or 60 mg with water every 12 hours depending on product.",
      max: "Do not exceed the product label, commonly 180 mg/day or 60 mg twice daily.",
      notes: [
        "Avoid taking with fruit juices.",
        "Do not take at the same time as aluminum or magnesium antacids."
      ]
    },
    pediatric: {
      summary: "Many 180 mg tablet labels are for children 12 years and older. Children under 12 years: do not use that product unless an age-appropriate label or doctor directs.",
      calculator: null,
      cautions: [
        "Kidney disease and older age require medical advice."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [
      {
        with: "Fruit juices",
        terms: ["grapefruit juice", "orange juice", "apple juice", "fruit juice"],
        severity: "moderate",
        note: "Can reduce fexofenadine absorption; take with water."
      },
      {
        with: "Aluminum or magnesium antacids",
        terms: ["aluminum hydroxide", "magnesium hydroxide", "antacid", "maalox", "mylanta"],
        severity: "moderate",
        note: "Can reduce fexofenadine absorption; separate dosing according to label/reference."
      }
    ],
    contraindications: [
      "Allergy to fexofenadine or product ingredients.",
      "Kidney disease without medical advice."
    ],
    counseling: [
      "Take with water.",
      "Avoid fruit juice around dosing.",
      "Refer for anaphylaxis symptoms, wheezing, eye pain, infection signs, or persistent symptoms."
    ],
    redFlags: [
      "Throat/tongue/lip swelling, breathing difficulty, collapse, or rapidly worsening hives.",
      "Severe sinus pain, high fever, purulent discharge, eye pain, or vision change."
    ],
    references: ["DailyMed: Fexofenadine OTC label"]
  },
  {
    id: "pseudoephedrine",
    name: "Pseudoephedrine",
    generic: "Pseudoephedrine hydrochloride",
    category: "Respiratory",
    directSupply: true,
    supplyStatus: "Behind-counter or pharmacist-controlled in some countries; supply only within legal limits and after cardiovascular/interaction screening.",
    tags: ["Decongestant", "BP caution", "Controlled sale"],
    uses: [
      "Temporary relief of nasal and sinus congestion due to colds, hay fever, or other upper respiratory allergies."
    ],
    forms: [
      "Immediate-release tablets: commonly 30 mg or 60 mg.",
      "Extended-release tablets: commonly 120 mg every 12 hours or 240 mg every 24 hours depending on label."
    ],
    adultDose: {
      summary: "For many 12-hour products, adults and children 12 years and over take 1 tablet every 12 hours.",
      max: "Do not exceed product label; a 120 mg ER product commonly limits to 2 tablets in 24 hours.",
      notes: [
        "Avoid near bedtime if insomnia occurs.",
        "Screen for blood pressure, cardiac disease, thyroid disease, diabetes, and prostate/urinary retention symptoms."
      ]
    },
    pediatric: {
      summary: "Many ER products are not for children under 12 years. Use only age-appropriate products and local pediatric cold-medicine guidance.",
      calculator: null,
      cautions: [
        "Avoid use in young children unless specifically directed by a clinician and an age-appropriate label."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding; avoid self-treatment when hypertension, preeclampsia risk, or complicated pregnancy is present."
    },
    interactions: [
      {
        with: "MAOIs",
        terms: ["phenelzine", "tranylcypromine", "isocarboxazid", "selegiline", "rasagiline", "linezolid", "methylene blue"],
        severity: "high",
        note: "Contraindicated or requires urgent prescriber review because severe hypertension can occur."
      },
      {
        with: "Stimulants and sympathomimetics",
        terms: ["amphetamine", "methylphenidate", "phenylephrine", "caffeine", "decongestant"],
        severity: "moderate",
        note: "Additive palpitations, blood pressure, anxiety, and insomnia."
      },
      {
        with: "Blood pressure medicines",
        terms: ["beta blocker", "metoprolol", "atenolol", "lisinopril", "amlodipine", "losartan"],
        severity: "moderate",
        note: "May oppose blood-pressure control; screen and refer if uncontrolled."
      }
    ],
    contraindications: [
      "Current or recent MAOI use.",
      "Severe or uncontrolled hypertension, significant heart disease, hyperthyroidism, diabetes, or urinary retention without medical advice."
    ],
    counseling: [
      "Do not exceed legal purchase or dose limits.",
      "May cause nervousness, dizziness, sleeplessness, or palpitations.",
      "Refer if symptoms do not improve within 7 days or occur with fever."
    ],
    redFlags: [
      "Severe hypertension, chest pain, arrhythmia, shortness of breath, severe headache.",
      "Fever, facial swelling, severe sinus pain, symptoms longer than 10 days, or worsening after improvement.",
      "Pregnancy with hypertension or complicated disease."
    ],
    references: ["DailyMed: Pseudoephedrine label"]
  },
  {
    id: "guaifenesin",
    name: "Guaifenesin",
    generic: "Guaifenesin extended-release",
    category: "Respiratory",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for productive cough with mucus in adults and children 12 years and older; verify local law.",
    tags: ["Expectorant", "Mucus", "Hydration"],
    uses: [
      "Helps loosen phlegm and thin bronchial secretions to make coughs more productive."
    ],
    forms: [
      "Extended-release tablet: commonly 600 mg or 1200 mg.",
      "Immediate-release liquids/tablets exist with different dosing."
    ],
    adultDose: {
      summary: "For 1200 mg extended-release tablets, adults and children 12 years and over commonly take 1 tablet every 12 hours with water.",
      max: "Do not exceed 2400 mg/day for common adult ER labeling; verify product strength.",
      notes: [
        "Swallow ER tablets whole unless the product says otherwise.",
        "Adequate fluids can help secretion clearance."
      ]
    },
    pediatric: {
      summary: "Many ER products are not for children under 12 years. Use age-appropriate liquid products or refer.",
      calculator: null,
      cautions: [
        "Persistent cough in children, wheeze, fast breathing, or dehydration requires assessment."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [],
    contraindications: [
      "Children under the product's labeled age.",
      "Persistent/chronic cough from smoking, asthma, chronic bronchitis, or emphysema without medical advice."
    ],
    counseling: [
      "Drink water unless fluid-restricted.",
      "Do not use only to suppress warning symptoms of serious respiratory illness.",
      "Refer if cough lasts more than 7 days, comes back, or occurs with fever, rash, or persistent headache."
    ],
    redFlags: [
      "Shortness of breath, chest pain, blue lips, confusion, high fever, coughing blood.",
      "Cough in infant, frail older adult, pregnancy with fever, or chronic lung disease flare.",
      "Symptoms lasting more than 7 days or worsening."
    ],
    references: ["DailyMed: Guaifenesin ER label"]
  },
  {
    id: "dextromethorphan",
    name: "Dextromethorphan",
    generic: "Dextromethorphan hydrobromide",
    category: "Respiratory",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for short-term dry cough; verify local law, abuse risk, and MAOI/serotonergic interactions.",
    tags: ["Cough suppressant", "MAOI contraindication", "Serotonin caution"],
    uses: [
      "Temporary relief of cough due to minor throat and bronchial irritation as may occur with a cold or inhaled irritants.",
      "May reduce cough impulse to help sleep on some labels."
    ],
    forms: [
      "Capsule/caplet: commonly 15 mg.",
      "Liquid and extended-release suspension forms exist with different dose intervals."
    ],
    adultDose: {
      summary: "Product-specific. A 15 mg caplet product commonly uses 2 caplets every 6 to 8 hours, not exceeding the product label maximum.",
      max: "Verify exact product; many adult labels cap total daily dose at 120 mg/day.",
      notes: [
        "Avoid if cough has too much mucus unless clinician-directed.",
        "Screen for MAOIs and serotonergic medicines."
      ]
    },
    pediatric: {
      summary: "Use only age-appropriate pediatric products. Many adult caplet products are for children 12 years and older.",
      calculator: null,
      cautions: [
        "Do not use in young children without clinician direction.",
        "Cough with breathing difficulty, fever, or chronic disease needs assessment."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [
      {
        with: "MAOIs",
        terms: ["phenelzine", "tranylcypromine", "isocarboxazid", "selegiline", "rasagiline", "linezolid", "methylene blue"],
        severity: "high",
        note: "Do not use during MAOI therapy or within 2 weeks after stopping."
      },
      {
        with: "Serotonergic medicines",
        terms: ["sertraline", "fluoxetine", "paroxetine", "citalopram", "escitalopram", "venlafaxine", "duloxetine", "tramadol", "linezolid"],
        severity: "moderate",
        note: "Serotonin toxicity risk is higher with combinations or high doses; refer if multiple serotonergic drugs."
      }
    ],
    contraindications: [
      "Current MAOI use or use within the last 2 weeks.",
      "Chronic cough from smoking, asthma, chronic bronchitis, emphysema, or cough with too much phlegm without medical advice."
    ],
    counseling: [
      "Do not exceed dose; misuse can be dangerous.",
      "Avoid duplicate cough/cold products containing dextromethorphan.",
      "Stop and refer if cough lasts more than 7 days, returns, or occurs with fever, rash, or persistent headache."
    ],
    redFlags: [
      "Shortness of breath, wheezing, chest pain, coughing blood, high fever, blue lips.",
      "Cough in infant, pregnancy with fever, chronic lung disease flare, or immunocompromised patient.",
      "Confusion, agitation, tremor, sweating, diarrhea, or fever after serotonergic combination."
    ],
    references: ["DailyMed: Dextromethorphan label"]
  },
  {
    id: "oxymetazoline",
    name: "Oxymetazoline Nasal Spray",
    generic: "Oxymetazoline hydrochloride 0.05%",
    category: "Respiratory",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for short-term nasal congestion; verify local law and avoid prolonged use.",
    tags: ["Nasal decongestant", "3 day limit", "BP caution"],
    uses: [
      "Temporary relief of nasal congestion due to colds, hay fever, or upper respiratory allergies.",
      "Temporary sinus congestion/pressure relief on many labels."
    ],
    forms: [
      "Nasal spray: commonly oxymetazoline hydrochloride 0.05%."
    ],
    adultDose: {
      summary: "Adults and children 6 to under 12 years with adult supervision: commonly 2 or 3 sprays in each nostril every 10 to 12 hours.",
      max: "Do not exceed 2 doses in 24 hours and do not use for more than 3 days unless directed.",
      notes: [
        "Frequent or prolonged use can worsen congestion.",
        "Do not share bottle because infection can spread."
      ]
    },
    pediatric: {
      summary: "Children 6 to under 12 years require adult supervision. Children under 6 years: ask a doctor.",
      calculator: null,
      cautions: [
        "Avoid accidental swallowing and keep out of reach."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [
      {
        with: "MAOIs or stimulants",
        terms: ["phenelzine", "tranylcypromine", "selegiline", "rasagiline", "linezolid", "amphetamine", "methylphenidate", "pseudoephedrine"],
        severity: "moderate",
        note: "Potential additive sympathomimetic effects; screen blood pressure and refer when high-risk."
      }
    ],
    contraindications: [
      "Use longer than 3 days without clinician direction.",
      "Severe hypertension, heart disease, thyroid disease, diabetes, or urinary retention without medical advice."
    ],
    counseling: [
      "Limit to 3 days to reduce rebound congestion.",
      "Prime and use spray according to product instructions.",
      "Stop if symptoms persist, worsen, or significant burning/irritation occurs."
    ],
    redFlags: [
      "Severe sinus pain, high fever, facial swelling, symptoms over 10 days, or worsening after improvement.",
      "Chest pain, palpitations, severe headache, or uncontrolled hypertension."
    ],
    references: ["DailyMed: Oxymetazoline nasal spray label"]
  },
  {
    id: "saline-nasal",
    name: "Saline Nasal Spray",
    generic: "Sodium chloride 0.65% nasal spray/drops",
    category: "Respiratory",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for nasal dryness/congestion support across ages; verify product instructions.",
    tags: ["Nasal moisture", "Infants", "Non-drug"],
    uses: [
      "Moisturizes dry, irritated, or crusty nasal passages.",
      "Helps loosen mucus secretions for easier removal from nose and sinuses."
    ],
    forms: [
      "Nasal spray or drops, commonly sodium chloride 0.65%."
    ],
    adultDose: {
      summary: "Children and adults: many labels use 2 to 6 sprays/drops into each nostril as often as needed or as directed.",
      max: "No strict daily maximum on many labels; use hygienically and avoid sharing.",
      notes: [
        "Clean nozzle after use."
      ]
    },
    pediatric: {
      summary: "Newborns/infants: many labels use 2 to 6 drops in each nostril as often as needed, with gentle aspiration when appropriate.",
      calculator: null,
      cautions: [
        "Use gentle technique; avoid forceful aspiration.",
        "Infants with breathing difficulty, poor feeding, fever, or dehydration need urgent assessment."
      ]
    },
    pregnancy: {
      level: "compatible",
      summary: "Non-medicated saline is generally compatible with pregnancy and breastfeeding; verify product ingredients."
    },
    interactions: [],
    contraindications: [
      "Do not share between patients.",
      "Avoid contaminated products or damaged seals."
    ],
    counseling: [
      "Use before feeding/sleep in congested infants when helpful.",
      "Humidification and fluids may help when appropriate.",
      "Refer for severe symptoms or infection red flags."
    ],
    redFlags: [
      "Infant with fever, breathing difficulty, cyanosis, poor feeding, lethargy, or dehydration.",
      "Severe sinus pain, facial swelling, high fever, or symptoms lasting more than 10 days."
    ],
    references: ["DailyMed: Saline nasal spray label"]
  },
  {
    id: "terbinafine",
    name: "Terbinafine 1% Cream",
    generic: "Terbinafine hydrochloride topical 1%",
    category: "Dermatology",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for typical athlete's foot, jock itch, or ringworm in adults/children 12 years and older; verify local law.",
    tags: ["Antifungal", "Tinea", "Short course"],
    uses: [
      "Cures most athlete's foot, jock itch, and ringworm.",
      "Relieves itching, burning, cracking, and scaling that accompany these fungal infections."
    ],
    forms: [
      "Topical cream 1%."
    ],
    adultDose: {
      summary: "Adults and children 12 years and older: apply to clean, dry affected skin. Between toes: twice daily for 1 week; bottom/sides of feet: twice daily for 2 weeks; jock itch/ringworm: once daily for 1 week on many labels.",
      max: "External use only; do not use in or near mouth/eyes, on nails/scalp, or for vaginal yeast infections.",
      notes: [
        "Change socks/shoes and keep area dry."
      ]
    },
    pediatric: {
      summary: "Children under 12 years: ask a doctor.",
      calculator: null,
      cautions: [
        "Scalp, nail, widespread, recurrent, painful, or diabetic foot infections need referral."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding, especially for large areas or breast-area application."
    },
    interactions: [],
    contraindications: [
      "Nail or scalp infection, eye/mouth use, vaginal yeast infection, or children under 12 without doctor direction."
    ],
    counseling: [
      "Apply for the full labeled duration.",
      "Wash hands after application unless treating hands.",
      "Stop and refer if irritation is severe or infection does not improve."
    ],
    redFlags: [
      "Diabetes with foot lesions, ulcers, cellulitis, fever, pus, severe pain.",
      "Scalp or nail involvement, immunocompromised patient, or recurrent infection."
    ],
    references: ["DailyMed: Terbinafine cream label"]
  },
  {
    id: "miconazole-vaginal",
    name: "Miconazole Vaginal Cream",
    generic: "Miconazole nitrate 2% vaginal cream",
    category: "Women's health",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for previously diagnosed uncomplicated vaginal yeast infection; verify local law and screen for first episode/red flags.",
    tags: ["Vaginal antifungal", "Warfarin caution", "Triage required"],
    uses: [
      "Treats vaginal yeast infections.",
      "Relieves external itching and irritation due to a vaginal yeast infection."
    ],
    forms: [
      "Vaginal cream 2%, commonly 100 mg per applicator.",
      "Shorter-course higher-strength products exist and have different directions."
    ],
    adultDose: {
      summary: "Product-specific. A 2% seven-day product commonly uses 1 applicatorful intravaginally at bedtime for 7 nights, with external cream to itchy/irritated areas if supplied.",
      max: "Use the full course exactly as labeled; do not use for first-ever symptoms without medical diagnosis.",
      notes: [
        "For vaginal use only.",
        "Avoid tampons, douches, or vaginal intercourse if product label advises."
      ]
    },
    pediatric: {
      summary: "Adolescents with first symptoms, pelvic pain, fever, pregnancy, recurrent symptoms, or STI risk need medical evaluation rather than simple OTC supply.",
      calculator: null,
      cautions: [
        "Do not assume pediatric or adolescent genital symptoms are yeast without assessment."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Pregnancy with vaginal symptoms should be assessed by a health professional before treatment."
    },
    interactions: [
      {
        with: "Warfarin",
        terms: ["warfarin", "coumadin"],
        severity: "high",
        note: "Label warns bleeding or bruising may occur; refer before use."
      }
    ],
    contraindications: [
      "Never had a vaginal yeast infection diagnosed by a doctor.",
      "Lower abdominal, back, or shoulder pain; fever; chills; nausea; vomiting; foul-smelling discharge.",
      "Frequent vaginal yeast infections or possible HIV exposure without medical assessment."
    ],
    counseling: [
      "Use at bedtime and complete the course.",
      "Symptoms should improve; stop and refer if allergic reaction or significant irritation occurs.",
      "Refer if symptoms do not improve in 3 days, last more than 7 days, or return within 2 months."
    ],
    redFlags: [
      "First episode, pregnancy, pelvic/lower abdominal pain, fever, foul-smelling discharge, sores, STI exposure.",
      "Recurrent infections, diabetes symptoms, immunocompromised state, or warfarin use."
    ],
    references: ["DailyMed: Miconazole vaginal cream label"]
  }
];

const SUPPLY_GUIDE = [
  {
    title: "Pain or Fever",
    options: ["Acetaminophen when liver risk is acceptable.", "Ibuprofen when NSAID risks are acceptable.", "Non-drug support such as fluids, rest, cooling measures for fever comfort."],
    refer: ["Infant younger than 3 months with fever.", "Pregnancy at 20 weeks or later for NSAID request.", "Severe pain, trauma, chest pain, stiff neck, confusion, rash, dehydration, or fever lasting more than 3 days."]
  },
  {
    title: "Allergy",
    options: ["Cetirizine or loratadine for daytime allergic rhinitis.", "Diphenhydramine only when sedation risk is acceptable.", "Saline spray or allergen avoidance when symptoms are mild."],
    refer: ["Wheezing, facial/tongue swelling, throat tightness, collapse, or suspected anaphylaxis.", "Eye pain, vision change, purulent discharge.", "Symptoms after a new medicine with fever or widespread rash."]
  },
  {
    title: "Diarrhea",
    options: ["ORS for hydration.", "Loperamide for short-term non-bloody diarrhea in eligible patients.", "Diet and fluid counseling."],
    refer: ["Blood, black stool, high fever, severe abdominal pain, dehydration.", "Diarrhea more than 24 hours in a young child or more than 2 days in an adult.", "Recent antibiotic use, pregnancy with significant dehydration, or immunocompromised patient."]
  },
  {
    title: "Heartburn",
    options: ["Calcium carbonate for occasional symptoms.", "Omeprazole OTC for frequent heartburn in adults when no alarm symptoms.", "Lifestyle and trigger review."],
    refer: ["Chest pain, shortness of breath, sweating, jaw/arm pain.", "Trouble swallowing, vomiting blood, black stools, unexplained weight loss.", "Symptoms needing OTC PPI more than every 4 months."]
  },
  {
    title: "Minor Rash or Itch",
    options: ["Hydrocortisone 1% for short-term inflammatory itch.", "Clotrimazole 1% or terbinafine 1% for typical tinea pattern.", "Moisturizer, barrier care, and irritant avoidance."],
    refer: ["Eye/face involvement, fever, severe pain, spreading redness, pus.", "Infants, immunocompromised patients, diabetic foot problems.", "No improvement within labeled time frame."]
  },
  {
    title: "Cough, Cold, Congestion",
    options: ["Saline spray/drops for nasal dryness or infant congestion support.", "Guaifenesin for productive cough with thick mucus.", "Dextromethorphan for short-term dry cough when MAOI/serotonin risks are acceptable.", "Pseudoephedrine or oxymetazoline only after cardiovascular and duration screening."],
    refer: ["Shortness of breath, chest pain, blue lips, confusion, coughing blood, high fever.", "Infant, frail older adult, pregnancy with fever, chronic lung disease flare, or immunocompromised patient.", "Symptoms longer than 7 to 10 days, worsening after improvement, severe sinus pain, or facial swelling."]
  },
  {
    title: "Constipation",
    options: ["Polyethylene glycol 3350 for occasional adult constipation when no obstruction/red flags.", "Bisacodyl for short-term stimulant effect when cramping risk is acceptable.", "Fiber, fluids, mobility, and medication review when appropriate."],
    refer: ["Rectal bleeding, severe abdominal pain, vomiting, fever, obstruction symptoms.", "Sudden bowel habit change lasting more than 2 weeks, weight loss, anemia symptoms.", "Children, pregnancy, kidney disease, or need for laxative beyond 1 week."]
  },
  {
    title: "Vaginal Yeast Symptoms",
    options: ["Miconazole vaginal cream only for previously diagnosed uncomplicated yeast symptoms.", "Screen pregnancy, warfarin, recurrent symptoms, first episode, STI risk, and pelvic pain before supply.", "Explain full-course use and return criteria."],
    refer: ["First-ever symptoms, pregnancy, pelvic/lower abdominal pain, fever, chills, nausea, vomiting, foul smell.", "Warfarin use, recurrent infections, diabetes/immunocompromise concerns, STI exposure.", "No improvement in 3 days, symptoms lasting more than 7 days, or recurrence within 2 months."]
  },
  {
    title: "Future Protocols",
    options: ["Add local formulary items with the Add Drug form.", "Record protocol-dependent supply rules.", "Export custom JSON for backup or team review."],
    refer: ["Any medicine outside legal scope.", "Uncertain diagnosis, high-risk patient, or unclear product strength.", "Missing dose data or incomplete contraindication screening."]
  }
];

const STORAGE_KEY = "pharmacist-drug-guide-custom-records-v1";
const UI_STORAGE_KEY = "pharmacist-drug-guide-ui-v1";

const state = {
  query: "",
  filter: "all",
  directOnly: false,
  selectedId: BASE_DRUGS[0].id,
  view: "directory",
  interactionIds: [BASE_DRUGS[0].id]
};

const dom = {
  searchInput: document.getElementById("searchInput"),
  directOnly: document.getElementById("directOnly"),
  drugList: document.getElementById("drugList"),
  drugDetail: document.getElementById("drugDetail"),
  drugCount: document.getElementById("drugCount"),
  directCount: document.getElementById("directCount"),
  calcCount: document.getElementById("calcCount"),
  pregnancyCount: document.getElementById("pregnancyCount"),
  calcDrug: document.getElementById("calcDrug"),
  calcWeight: document.getElementById("calcWeight"),
  calcAge: document.getElementById("calcAge"),
  calcConcentration: document.getElementById("calcConcentration"),
  calculateDose: document.getElementById("calculateDose"),
  calcResult: document.getElementById("calcResult"),
  interactionDrug: document.getElementById("interactionDrug"),
  addInteractionDrug: document.getElementById("addInteractionDrug"),
  selectedInteractions: document.getElementById("selectedInteractions"),
  patientMeds: document.getElementById("patientMeds"),
  checkInteractions: document.getElementById("checkInteractions"),
  interactionResult: document.getElementById("interactionResult"),
  addDrugForm: document.getElementById("addDrugForm"),
  exportData: document.getElementById("exportData"),
  importData: document.getElementById("importData"),
  dataPort: document.getElementById("dataPort"),
  resetData: document.getElementById("resetData"),
  supplyGuide: document.getElementById("supplyGuide"),
  sourceList: document.getElementById("sourceList")
};

function loadCustomDrugs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCustomDrugs(drugs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(drugs, null, 2));
}

let customDrugs = loadCustomDrugs();

function saveUiState() {
  localStorage.setItem(UI_STORAGE_KEY, JSON.stringify({
    query: state.query,
    filter: state.filter,
    directOnly: state.directOnly,
    selectedId: state.selectedId,
    view: state.view,
    interactionIds: state.interactionIds
  }));
}

function restoreUiState() {
  try {
    const raw = localStorage.getItem(UI_STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (typeof saved.query === "string") {
      state.query = saved.query;
      dom.searchInput.value = saved.query;
    }
    if (typeof saved.filter === "string") state.filter = saved.filter;
    if (typeof saved.directOnly === "boolean") {
      state.directOnly = saved.directOnly;
      dom.directOnly.checked = saved.directOnly;
    }
    if (typeof saved.selectedId === "string" && allDrugs().some((drug) => drug.id === saved.selectedId)) {
      state.selectedId = saved.selectedId;
    }
    if (typeof saved.view === "string" && document.getElementById(`${saved.view}View`)) state.view = saved.view;
    if (Array.isArray(saved.interactionIds)) {
      state.interactionIds = saved.interactionIds.filter((id) => allDrugs().some((drug) => drug.id === id));
    }
  } catch {
    localStorage.removeItem(UI_STORAGE_KEY);
  }
}

function allDrugs() {
  return [...BASE_DRUGS, ...customDrugs];
}

function normalize(value) {
  return String(value || "").trim().toLowerCase();
}

function listText(items) {
  if (!items || !items.length) return "";
  return items.map((item) => (typeof item === "string" ? item : JSON.stringify(item))).join(" ");
}

function drugSearchHaystack(drug) {
  return normalize([
    drug.name,
    drug.generic,
    drug.category,
    drug.supplyStatus,
    listText(drug.tags),
    listText(drug.uses),
    listText(drug.forms),
    drug.adultDose?.summary,
    drug.pediatric?.summary,
    drug.pregnancy?.summary,
    listText(drug.interactions?.map((item) => `${item.with} ${item.note}`)),
    listText(drug.counseling),
    listText(drug.redFlags)
  ].join(" "));
}

function filteredDrugs() {
  return allDrugs().filter((drug) => {
    const matchesFilter = state.filter === "all" || drug.category === state.filter;
    const matchesDirect = !state.directOnly || drug.directSupply;
    const matchesQuery = !state.query || drugSearchHaystack(drug).includes(normalize(state.query));
    return matchesFilter && matchesDirect && matchesQuery;
  });
}

function getDrug(id) {
  return allDrugs().find((drug) => drug.id === id) || allDrugs()[0];
}

function sourceByLabel(label) {
  return SOURCE_LIBRARY.find((source) => source.label === label);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function tagClass(tag) {
  const lower = normalize(tag);
  if (lower.includes("pregnancy") || lower.includes("heart warning") || lower.includes("fall")) return "rose";
  if (lower.includes("calculator") || lower.includes("children")) return "teal";
  if (lower.includes("compatible") || lower.includes("hydration")) return "green";
  if (lower.includes("caution") || lower.includes("short")) return "amber";
  return "";
}

function renderDashboard() {
  const drugs = allDrugs();
  dom.drugCount.textContent = drugs.length;
  dom.directCount.textContent = drugs.filter((drug) => drug.directSupply).length;
  dom.calcCount.textContent = drugs.filter((drug) => drug.pediatric?.calculator).length;
  dom.pregnancyCount.textContent = drugs.filter((drug) => drug.pregnancy?.level === "review" || drug.pregnancy?.level === "avoid").length;
}

function renderDrugList() {
  const drugs = filteredDrugs();
  if (!drugs.length) {
    dom.drugList.innerHTML = '<div class="empty-state">No matching drug records.</div>';
    return;
  }

  if (!drugs.some((drug) => drug.id === state.selectedId)) {
    state.selectedId = drugs[0].id;
  }

  dom.drugList.innerHTML = drugs.map((drug) => {
    const tags = [drug.category, drug.directSupply ? "Direct" : "Refer"].concat(drug.tags || []).slice(0, 4);
    return `
      <button class="drug-card ${drug.id === state.selectedId ? "active" : ""}" data-id="${escapeHtml(drug.id)}" type="button">
        <h3>${escapeHtml(drug.name)}</h3>
        <p>${escapeHtml(drug.generic)}</p>
        <div class="tag-row">
          ${tags.map((tag) => `<span class="tag ${tagClass(tag)}">${escapeHtml(tag)}</span>`).join("")}
        </div>
      </button>
    `;
  }).join("");
}

function renderListBlock(title, items, emptyText = "No data recorded.") {
  if (!items || !items.length) {
    return `<div class="info-block"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(emptyText)}</p></div>`;
  }
  return `
    <div class="info-block">
      <h3>${escapeHtml(title)}</h3>
      <ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    </div>
  `;
}

function renderInteractions(interactions) {
  if (!interactions || !interactions.length) {
    return '<div class="info-block"><h3>Interactions</h3><p>No seed interactions recorded. Verify with a full interaction reference.</p></div>';
  }

  return `
    <div class="info-block full">
      <h3>Interactions</h3>
      <ul>
        ${interactions.map((item) => `
          <li><span class="severity ${escapeHtml(item.severity)}">${escapeHtml(item.severity)}</span><strong>${escapeHtml(item.with)}:</strong> ${escapeHtml(item.note)}</li>
        `).join("")}
      </ul>
    </div>
  `;
}

function renderReferences(labels) {
  if (!labels || !labels.length) return "";
  return `
    <div class="info-block full">
      <h3>References</h3>
      <ul>
        ${labels.map((label) => {
          const source = sourceByLabel(label);
          if (!source) return `<li>${escapeHtml(label)}</li>`;
          return `<li><a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(source.label)}</a></li>`;
        }).join("")}
      </ul>
    </div>
  `;
}

function renderDrugDetail() {
  const drug = getDrug(state.selectedId);
  if (!drug) {
    dom.drugDetail.innerHTML = '<div class="empty-state">Select a drug.</div>';
    return;
  }

  const pregnancyClass = drug.pregnancy?.level === "avoid" ? "rose" : drug.pregnancy?.level === "compatible" ? "green" : "amber";
  const pediatricSummary = drug.pediatric?.summary || "No pediatric data recorded.";
  const calculatorTag = drug.pediatric?.calculator ? '<span class="tag teal">Calculator</span>' : "";
  dom.drugDetail.innerHTML = `
    <div class="detail-title">
      <div>
        <p class="eyebrow">${escapeHtml(drug.category)}</p>
        <h2>${escapeHtml(drug.name)}</h2>
        <p>${escapeHtml(drug.generic)}</p>
      </div>
      <div class="tag-row">
        <span class="tag ${drug.directSupply ? "green" : "rose"}">${drug.directSupply ? "Direct supply" : "Refer"}</span>
        <span class="tag ${pregnancyClass}">Pregnancy: ${escapeHtml(drug.pregnancy?.level || "review")}</span>
        ${calculatorTag}
        ${(drug.tags || []).map((tag) => `<span class="tag ${tagClass(tag)}">${escapeHtml(tag)}</span>`).join("")}
      </div>
    </div>

    <div class="detail-grid">
      <div class="info-block full">
        <h3>Supply Status</h3>
        <p>${escapeHtml(drug.supplyStatus)}</p>
      </div>
      ${renderListBlock("Uses", drug.uses)}
      ${renderListBlock("Dosage Forms", drug.forms)}
      <div class="info-block">
        <h3>Adult Dose</h3>
        <p>${escapeHtml(drug.adultDose?.summary || "No adult dose recorded.")}</p>
        ${drug.adultDose?.max ? `<p><strong>Maximum:</strong> ${escapeHtml(drug.adultDose.max)}</p>` : ""}
        ${drug.adultDose?.notes?.length ? `<ul>${drug.adultDose.notes.map((note) => `<li>${escapeHtml(note)}</li>`).join("")}</ul>` : ""}
      </div>
      <div class="info-block">
        <h3>Children</h3>
        <p>${escapeHtml(pediatricSummary)}</p>
        ${drug.pediatric?.cautions?.length ? `<ul>${drug.pediatric.cautions.map((note) => `<li>${escapeHtml(note)}</li>`).join("")}</ul>` : ""}
      </div>
      <div class="info-block full">
        <h3>Pregnancy and Breastfeeding</h3>
        <p>${escapeHtml(drug.pregnancy?.summary || "Ask a health professional before use.")}</p>
      </div>
      ${renderInteractions(drug.interactions)}
      ${renderListBlock("Contraindications and Cautions", drug.contraindications)}
      ${renderListBlock("Counseling", drug.counseling)}
      ${renderListBlock("Referral Red Flags", drug.redFlags)}
      ${renderReferences(drug.references)}
    </div>
  `;
}

function renderCalcOptions() {
  const options = allDrugs()
    .filter((drug) => drug.pediatric?.calculator)
    .map((drug) => `<option value="${escapeHtml(drug.id)}">${escapeHtml(drug.name)}</option>`)
    .join("");
  dom.calcDrug.innerHTML = options;
  const selected = getDrug(dom.calcDrug.value) || allDrugs().find((drug) => drug.pediatric?.calculator);
  if (selected?.pediatric?.calculator?.concentrationMgPer5Ml) {
    dom.calcConcentration.value = selected.pediatric.calculator.concentrationMgPer5Ml;
  } else {
    dom.calcConcentration.value = "";
  }
}

function renderInteractionOptions() {
  dom.interactionDrug.innerHTML = allDrugs()
    .map((drug) => `<option value="${escapeHtml(drug.id)}">${escapeHtml(drug.name)}</option>`)
    .join("");
}

function renderSelectedInteractions() {
  if (!state.interactionIds.length) {
    dom.selectedInteractions.innerHTML = '<span class="chip">No selected app drugs</span>';
    return;
  }
  dom.selectedInteractions.innerHTML = state.interactionIds.map((id) => {
    const drug = getDrug(id);
    return `
      <span class="chip">
        ${escapeHtml(drug.name)}
        <button class="tiny-button" data-remove-interaction="${escapeHtml(id)}" type="button">Remove</button>
      </span>
    `;
  }).join("");
}

function renderSupplyGuide() {
  dom.supplyGuide.innerHTML = SUPPLY_GUIDE.map((item) => `
    <article class="supply-card">
      <h3>${escapeHtml(item.title)}</h3>
      <p><strong>Options</strong></p>
      <ul>${item.options.map((text) => `<li>${escapeHtml(text)}</li>`).join("")}</ul>
      <p><strong>Refer</strong></p>
      <ul>${item.refer.map((text) => `<li>${escapeHtml(text)}</li>`).join("")}</ul>
    </article>
  `).join("");
}

function renderSources() {
  dom.sourceList.innerHTML = SOURCE_LIBRARY.map((source) => `
    <article class="source-item">
      <div>
        <a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(source.label)}</a>
        <p>${escapeHtml(source.note)}</p>
      </div>
      <span class="tag teal">Open</span>
    </article>
  `).join("");
}

function switchView(view) {
  state.view = view;
  document.querySelectorAll(".view").forEach((element) => {
    element.classList.toggle("active-view", element.id === `${view}View`);
  });
  document.querySelectorAll(".view-tab").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === view);
  });
  saveUiState();
}

function renderAll() {
  renderDashboard();
  renderDrugList();
  renderDrugDetail();
  renderCalcOptions();
  renderInteractionOptions();
  renderSelectedInteractions();
  renderSupplyGuide();
  renderSources();
}

function calculateDose() {
  const drug = getDrug(dom.calcDrug.value);
  const calc = drug?.pediatric?.calculator;
  const weight = Number(dom.calcWeight.value);
  const ageMonths = Number(dom.calcAge.value);
  const concentration = Number(dom.calcConcentration.value);

  if (!drug || !calc || !weight || weight <= 0) {
    dom.calcResult.innerHTML = "<p>Enter a valid weight and select a calculator-enabled drug.</p>";
    return;
  }

  if (calc.ors) {
    const planA = weight < 10 ? "50 to 100 mL after each loose stool for many children under 24 months." : weight < 30 ? "100 to 200 mL after each loose stool for many children 2 to 10 years." : "200 to 400 mL after each loose stool for older children and adults.";
    dom.calcResult.innerHTML = `
      <p><strong>${escapeHtml(drug.name)}</strong></p>
      <p>${escapeHtml(planA)}</p>
      <p>Moderate or severe dehydration needs clinical assessment and a formal rehydration plan.</p>
    `;
    return;
  }

  if (!calc.doseMgKg || !concentration || concentration <= 0) {
    dom.calcResult.innerHTML = "<p>This record does not have a numeric oral-liquid calculator.</p>";
    return;
  }

  const rawDoseMg = weight * calc.doseMgKg;
  const cappedDoseMg = calc.maxSingleMg ? Math.min(rawDoseMg, calc.maxSingleMg) : rawDoseMg;
  const mgPerMl = concentration / 5;
  const mlPerDose = cappedDoseMg / mgPerMl;
  const rawDailyMax = weight * calc.maxDailyMgKg;
  const dailyMax = calc.maxDailyMgAbsolute ? Math.min(rawDailyMax, calc.maxDailyMgAbsolute) : rawDailyMax;
  const intervalDoses = calc.intervalHours ? Math.floor(24 / calc.intervalHours) : "";
  const dailyByDose = cappedDoseMg ? Math.floor(dailyMax / cappedDoseMg) : "";
  const doseLimitText = intervalDoses && dailyByDose ? Math.min(intervalDoses, dailyByDose) : dailyByDose || intervalDoses || "label";
  const ageWarning = Number.isFinite(ageMonths) && ageMonths < calc.minAgeMonths
    ? `<p><span class="severity high">refer</span>${escapeHtml(calc.referralAgeText)}</p>`
    : "";

  dom.calcResult.innerHTML = `
    ${ageWarning}
    <table>
      <tbody>
        <tr><th>Drug</th><td>${escapeHtml(drug.name)}</td></tr>
        <tr><th>Formula</th><td>${escapeHtml(calc.doseMgKg)} mg/kg per dose</td></tr>
        <tr><th>Dose</th><td>${cappedDoseMg.toFixed(0)} mg per dose${rawDoseMg !== cappedDoseMg ? " (capped by single-dose maximum)" : ""}</td></tr>
        <tr><th>Liquid volume</th><td>${mlPerDose.toFixed(1)} mL per dose at ${escapeHtml(concentration)} mg/5 mL</td></tr>
        <tr><th>Interval</th><td>Every ${escapeHtml(calc.intervalHours)} hours when needed, per record</td></tr>
        <tr><th>Daily maximum</th><td>${dailyMax.toFixed(0)} mg/day, up to ${escapeHtml(doseLimitText)} doses/day by this calculation</td></tr>
      </tbody>
    </table>
    <p>Always verify against the product label and patient-specific contraindications.</p>
  `;
}

function checkInteractionMatch(interaction, terms) {
  return terms.some((term) => interaction.terms?.some((known) => normalize(term).includes(normalize(known)) || normalize(known).includes(normalize(term))));
}

function parsePatientTerms() {
  return dom.patientMeds.value
    .split(/[\n,;]+/)
    .map((term) => term.trim())
    .filter(Boolean);
}

function checkInteractions() {
  const selectedDrugs = state.interactionIds.map(getDrug).filter(Boolean);
  const patientTerms = parsePatientTerms();
  const selectedNames = selectedDrugs.flatMap((drug) => [drug.name, drug.generic, ...(drug.tags || [])]);
  const terms = [...patientTerms, ...selectedNames];
  const findings = [];

  selectedDrugs.forEach((drug) => {
    (drug.interactions || []).forEach((interaction) => {
      if (checkInteractionMatch(interaction, terms)) {
        findings.push({
          drug: drug.name,
          with: interaction.with,
          severity: interaction.severity,
          note: interaction.note
        });
      }
    });
  });

  selectedDrugs.forEach((drugA, index) => {
    selectedDrugs.slice(index + 1).forEach((drugB) => {
      const termsB = [drugB.name, drugB.generic, ...(drugB.tags || [])];
      (drugA.interactions || []).forEach((interaction) => {
        if (checkInteractionMatch(interaction, termsB)) {
          findings.push({ drug: drugA.name, with: drugB.name, severity: interaction.severity, note: interaction.note });
        }
      });
      const termsA = [drugA.name, drugA.generic, ...(drugA.tags || [])];
      (drugB.interactions || []).forEach((interaction) => {
        if (checkInteractionMatch(interaction, termsA)) {
          findings.push({ drug: drugB.name, with: drugA.name, severity: interaction.severity, note: interaction.note });
        }
      });
    });
  });

  const unique = findings.filter((item, index, array) => {
    const key = `${item.drug}|${item.with}|${item.note}`;
    return array.findIndex((other) => `${other.drug}|${other.with}|${other.note}` === key) === index;
  });

  if (!unique.length) {
    dom.interactionResult.innerHTML = "<p>No seed interaction hit. Use a full interaction database for final checking.</p>";
    return;
  }

  dom.interactionResult.innerHTML = `
    <ul>
      ${unique.map((item) => `
        <li><span class="severity ${escapeHtml(item.severity)}">${escapeHtml(item.severity)}</span><strong>${escapeHtml(item.drug)} with ${escapeHtml(item.with)}:</strong> ${escapeHtml(item.note)}</li>
      `).join("")}
    </ul>
  `;
}

function slugify(value) {
  return normalize(value)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48) || `custom-${Date.now()}`;
}

function splitItems(value) {
  return String(value || "")
    .split(";")
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseInteractions(value) {
  return splitItems(value).map((entry) => {
    const [withPart, ...noteParts] = entry.split("-");
    const withValue = (withPart || "Unspecified").trim();
    const note = noteParts.join("-").trim() || "Verify clinical significance with a full interaction reference.";
    return {
      with: withValue,
      terms: [withValue],
      severity: "moderate",
      note
    };
  });
}

function addDrugFromForm(event) {
  event.preventDefault();
  const formData = new FormData(dom.addDrugForm);
  const name = formData.get("name");
  const generic = formData.get("generic");
  const id = `custom-${slugify(name)}-${Date.now().toString(36)}`;
  const newDrug = {
    id,
    name,
    generic,
    category: formData.get("category"),
    directSupply: String(formData.get("supplyStatus")).startsWith("Direct"),
    supplyStatus: formData.get("supplyStatus"),
    tags: ["Custom"],
    uses: splitItems(formData.get("uses")),
    forms: ["Custom record: add exact product forms and strengths."],
    adultDose: {
      summary: formData.get("adultDose") || "Add adult dose after verifying product labeling.",
      max: "",
      notes: ["Custom entry: verify all dosing before supply."]
    },
    pediatric: {
      summary: formData.get("pediatric") || "Add pediatric dosing only after verification.",
      calculator: null,
      cautions: ["Custom entry: pediatric use requires verified source."]
    },
    pregnancy: {
      level: "review",
      summary: formData.get("pregnancy") || "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: parseInteractions(formData.get("interactions")),
    contraindications: ["Custom entry: add contraindications before clinical use."],
    counseling: ["Custom entry: add counseling points before clinical use."],
    redFlags: ["Custom entry: add referral red flags before clinical use."],
    references: []
  };
  customDrugs.push(newDrug);
  saveCustomDrugs(customDrugs);
  state.selectedId = id;
  dom.addDrugForm.reset();
  switchView("directory");
  renderAll();
}

function exportData() {
  dom.dataPort.value = JSON.stringify(customDrugs, null, 2);
}

function importData() {
  try {
    const parsed = JSON.parse(dom.dataPort.value);
    if (!Array.isArray(parsed)) throw new Error("Custom data must be an array.");
    customDrugs = parsed.map((drug, index) => ({
      ...drug,
      id: drug.id || `custom-import-${index}-${Date.now().toString(36)}`
    }));
    saveCustomDrugs(customDrugs);
    state.selectedId = customDrugs[0]?.id || BASE_DRUGS[0].id;
    renderAll();
    dom.dataPort.value = JSON.stringify(customDrugs, null, 2);
  } catch (error) {
    dom.dataPort.value = `Import failed: ${error.message}`;
  }
}

function resetCustomData() {
  if (!confirm("Clear custom drug records and keep the built-in seed data?")) return;
  customDrugs = [];
  saveCustomDrugs(customDrugs);
  state.selectedId = BASE_DRUGS[0].id;
  renderAll();
}

function bindEvents() {
  dom.searchInput.addEventListener("input", (event) => {
    state.query = event.target.value;
    renderDrugList();
    renderDrugDetail();
    saveUiState();
  });

  dom.directOnly.addEventListener("change", (event) => {
    state.directOnly = event.target.checked;
    renderDrugList();
    renderDrugDetail();
    saveUiState();
  });

  document.querySelectorAll(".filter-pill").forEach((button) => {
    button.addEventListener("click", () => {
      state.filter = button.dataset.filter;
      document.querySelectorAll(".filter-pill").forEach((item) => item.classList.toggle("active", item === button));
      renderDrugList();
      renderDrugDetail();
      saveUiState();
    });
  });

  document.querySelectorAll(".view-tab").forEach((button) => {
    button.addEventListener("click", () => switchView(button.dataset.view));
  });

  dom.drugList.addEventListener("click", (event) => {
    const card = event.target.closest(".drug-card");
    if (!card) return;
    state.selectedId = card.dataset.id;
    renderDrugList();
    renderDrugDetail();
    saveUiState();
  });

  dom.calcDrug.addEventListener("change", () => {
    const calc = getDrug(dom.calcDrug.value)?.pediatric?.calculator;
    dom.calcConcentration.value = calc?.concentrationMgPer5Ml || "";
    dom.calcResult.innerHTML = "";
  });

  dom.calculateDose.addEventListener("click", calculateDose);

  dom.addInteractionDrug.addEventListener("click", () => {
    const id = dom.interactionDrug.value;
    if (!state.interactionIds.includes(id)) {
      state.interactionIds.push(id);
      renderSelectedInteractions();
      saveUiState();
    }
  });

  dom.selectedInteractions.addEventListener("click", (event) => {
    const removeId = event.target.dataset.removeInteraction;
    if (!removeId) return;
    state.interactionIds = state.interactionIds.filter((id) => id !== removeId);
    renderSelectedInteractions();
    saveUiState();
  });

  dom.checkInteractions.addEventListener("click", checkInteractions);
  dom.addDrugForm.addEventListener("submit", addDrugFromForm);
  dom.exportData.addEventListener("click", exportData);
  dom.importData.addEventListener("click", importData);
  dom.resetData.addEventListener("click", resetCustomData);
}

function syncControlsFromState() {
  document.querySelectorAll(".filter-pill").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === state.filter);
  });
  dom.searchInput.value = state.query;
  dom.directOnly.checked = state.directOnly;
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator) || location.protocol === "file:") return;
  navigator.serviceWorker.register("service-worker.js").catch(() => {});
}

restoreUiState();
syncControlsFromState();
bindEvents();
switchView(state.view);
renderAll();
registerServiceWorker();
