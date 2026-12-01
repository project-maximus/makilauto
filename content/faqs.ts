import type { Faq, FaqCategory } from "./types";

export const faqCategories: FaqCategory[] = [
  "After an accident",
  "Estimates and prices",
  "Mechanical",
  "Calibration",
  "Inspections",
];

export const faqs: Faq[] = [
  // ---- After an accident ----
  {
    id: "what-to-do-first",
    category: "After an accident",
    question: "What should I do in the first ten minutes?",
    answer:
      "Check that everyone is unhurt, then move out of traffic if the vehicle is driveable. Photograph the damage, the other vehicle, the plates and the wider scene. Exchange names, licence and insurance details. Call your insurer before you commit to a shop, then send us the photos.",
  },
  {
    id: "claim-or-not",
    category: "After an accident",
    question: "Should I claim, or pay for the repair myself?",
    answer:
      "That depends on your deductible and on how the claim would affect your premium. We give you a written estimate either way, at no cost, so you can compare the repair cost against your deductible before you decide. Your insurer is the only one who can tell you the premium effect.",
  },
  {
    id: "which-insurers",
    category: "After an accident",
    question: "Which insurers do you work with?",
    answer:
      "You can choose your own repair shop in Ontario, whoever your insurer is. We prepare estimates and photographs in the format adjusters ask for, and we will speak to your adjuster directly if you want us to. [TBC: confirm which insurers Makil has a direct arrangement with.]",
  },
  {
    id: "towing",
    category: "After an accident",
    question: "Can you arrange towing?",
    answer:
      "[TBC: confirm whether Makil offers towing, works with a towing partner, or neither.] If your vehicle cannot be driven, call us before you let anyone tow it, so that it goes to the shop you have chosen rather than a yard that charges storage.",
  },
  {
    id: "rental",
    category: "After an accident",
    question: "Will I have a car while mine is being repaired?",
    answer:
      "[TBC: confirm whether Makil offers a courtesy vehicle or helps arrange a rental.] Many policies include rental cover after a claim. Check your policy wording or ask your adjuster, and tell us what you have arranged so we can plan the repair dates around it.",
  },

  // ---- Estimates and prices ----
  {
    id: "estimate-cost",
    category: "Estimates and prices",
    question: "What does an estimate cost?",
    answer:
      "An estimate is free. Send photos through the estimate form and we will come back with a range, or bring the vehicle in and we will write it up properly. A photo estimate is a starting figure; the written one comes after we have seen the vehicle.",
  },
  {
    id: "approval",
    category: "Estimates and prices",
    question: "Could the price change once work starts?",
    answer:
      "It can, because damage is sometimes hidden until a panel comes off. If we find more than the estimate covers, we stop, call you and tell you the new figure. Nothing beyond what you have already approved gets done until you say so.",
  },
  {
    id: "how-long-collision",
    category: "Estimates and prices",
    question: "How long will my repair take?",
    answer:
      "It depends on the damage and on how quickly parts arrive. A scuffed bumper is a different job from a structural repair. We give you a date at the point you approve the estimate, and we call you if anything moves it.",
  },
  {
    id: "payment",
    category: "Estimates and prices",
    question: "How can I pay?",
    answer:
      "[TBC: confirm which payment methods Makil accepts, and whether a deposit is taken on parts.] We never ask for card details through this website or by email. Payment is arranged at the shop when you collect the vehicle, or through your insurer on a claim.",
  },
  {
    id: "wait-or-fix",
    category: "Estimates and prices",
    question: "How do I know the work is actually needed?",
    answer:
      "We tell you what is worn, what is close and what is still fine, and we will show you the part on the vehicle. If something can safely wait until your next visit, we say so. You decide what gets done on the day.",
  },

  // ---- Mechanical ----
  {
    id: "brake-cost",
    category: "Mechanical",
    question: "What does a brake job cost?",
    answer:
      "[TBC: confirm a from-price for pads and for pads with rotors.] The figure depends on the vehicle and on whether the rotors can be reused. We measure first and give you the price before we start, so you are never surprised at collection.",
  },
  {
    id: "tire-cost",
    category: "Mechanical",
    question: "Do you balance wheels when you fit tires?",
    answer:
      "Yes. Every wheel we refit is balanced on the machine, the nuts are torqued to the manufacturer's figure and the pressures are set. If your vehicle has tire pressure sensors, we check that they are reading before the car leaves.",
  },
  {
    id: "diagnostic-fee",
    category: "Mechanical",
    question: "Is a warning light the same as a diagnosis?",
    answer:
      "No. A fault code tells us which circuit is complaining, not which part has failed. We read every module, then test the parts that the code points at before replacing anything. That is slower than guessing, and it is why the right part gets fitted.",
  },
  {
    id: "ev-warranty",
    category: "Mechanical",
    question: "Will servicing here affect my hybrid or EV warranty?",
    answer:
      "Routine servicing and repairs at an independent shop do not void a manufacturer's warranty on their own, as long as the work is done properly and recorded. Keep the invoices. [TBC: confirm which high-voltage training and equipment Makil holds so we can name it here.]",
  },
  {
    id: "makes-covered",
    category: "Mechanical",
    question: "Which makes do you work on?",
    answer:
      "North American, Asian and European vehicles, in gas, hybrid and electric form. If there is a make or a system we cannot do properly, we will tell you on the phone rather than take the vehicle in and find out afterwards.",
  },

  // ---- Calibration ----
  {
    id: "when-calibration",
    category: "Calibration",
    question: "When does a camera need recalibrating?",
    answer:
      "After a windshield replacement, after front-end collision repair, after an alignment or suspension change, and after a camera or its bracket is disturbed. Some vehicles also ask for it after a ride height change. If a driver assistance warning is lit, it needs checking.",
  },
  {
    id: "alignment-before-calibration",
    category: "Calibration",
    question: "Why align the wheels before calibrating?",
    answer:
      "A camera is aimed relative to the direction the vehicle actually travels, not the direction it is pointed. If the thrust angle is out, the calibration is taught against a crooked reference and stays wrong. We measure and correct the alignment first, in the same building.",
  },
  {
    id: "calibration-report",
    category: "Calibration",
    question: "What do I get at the end?",
    answer:
      "A written report showing the pre-scan fault codes, the alignment figures, which systems were calibrated and the post-scan result. Keep it. Insurers and future buyers ask for it, and it is proof the safety systems were put back to the manufacturer's specification.",
  },
  {
    id: "glass-calibration",
    category: "Calibration",
    question: "My windshield was replaced elsewhere. Can you still calibrate?",
    answer:
      "Yes. Bring the vehicle in and tell us what was done and when. We pre-scan, check the alignment and calibrate to the manufacturer's procedure, then give you the report. You do not need to have had the glass fitted here.",
  },
  {
    id: "surround-view",
    category: "Calibration",
    question: "The overhead view has a seam in it. Is that a calibration fault?",
    answer:
      "Usually, yes. A surround-view system stitches four or more camera images together, and each has to be calibrated against the others. A mirror knock, a bumper repair or a tailgate replacement is enough to put one out and break the join.",
  },

  // ---- Inspections ----
  {
    id: "safety-cost",
    category: "Inspections",
    question: "What does a safety inspection cost?",
    answer:
      "[TBC: confirm the from-price and the typical duration.] The inspection fee covers the inspection itself, whether the vehicle passes or fails. Anything that needs fixing is quoted separately, and you decide whether we do it or you take the vehicle elsewhere.",
  },
  {
    id: "safety-what-to-bring",
    category: "Inspections",
    question: "What do I need to bring?",
    answer:
      "The vehicle, its ownership document and the key. If you are selling, bring the plate information too. Allow time: if something fails, you will want to talk through the quote rather than decide in the doorway on your way out.",
  },
  {
    id: "safety-fail",
    category: "Inspections",
    question: "What happens if my vehicle fails?",
    answer:
      "You get a written list of what failed and a price to put it right. You are free to have the work done here, or anywhere else, and then have the vehicle re-checked. A failed inspection is a list of jobs, not a verdict on the car.",
  },
  {
    id: "structural-scope",
    category: "Inspections",
    question: "Do you do structural or rebuilt-vehicle inspections?",
    answer:
      "[TBC: confirm whether Makil is licensed for structural and rebuilt-vehicle inspections, and under which programme.] This question will be answered properly here once the client confirms the licence. Call the shop in the meantime and we will tell you over the phone.",
  },
  {
    id: "emissions",
    category: "Inspections",
    question: "Do I still need an emissions test?",
    answer:
      "Ontario ended Drive Clean emissions testing for passenger vehicles in 2019, so most drivers do not. Heavy diesel commercial vehicles are a separate programme. If you have been asked for an emissions test, call us and we will tell you what actually applies.",
  },
];

export const faqsByCategory = (category: FaqCategory) =>
  faqs.filter((f) => f.category === category);

export const faqById = Object.fromEntries(faqs.map((f) => [f.id, f]));
