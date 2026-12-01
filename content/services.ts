import type { ServiceHub } from "./types";

/**
 * The three doors. Every service on the site hangs off one of these.
 * Prices and durations stay null until the client confirms them (see TODO.md).
 */
export const serviceHubs: ServiceHub[] = [
  {
    slug: "collision",
    name: "Collision",
    promise: "We repair the damage and handle the claim paperwork with you.",
    answer:
      "We straighten, replace and refinish damaged panels on cars, vans, SUVs and pickups. We also replace windshields and work through insurance claims with you.",
    photoAlt: "Photo: a damaged quarter panel on the bench, mid-repair",
    children: [
      {
        slug: "collision-repair",
        name: "Collision repair",
        answer:
          "We assess the damage, agree the work with you, then repair and refinish the affected panels. Structural damage is measured before any panel goes back on.",
        fromPrice: null,
        duration: null,
        included: [
          "Damage assessment and written estimate",
          "Panel repair or replacement",
          "Refinishing to the factory colour code",
          "Reassembly and a final check",
        ],
        signs: [
          "Panels no longer line up",
          "A door, hood or trunk will not close cleanly",
          "Paint is cracked, chipped or scraped back to metal",
          "A warning light appeared after an impact",
        ],
        steps: [
          { title: "Estimate", body: "We look at the vehicle and write down the work and the cost." },
          { title: "Approval", body: "You approve the estimate before anything is touched." },
          { title: "Repair", body: "Panels are repaired or replaced, then refinished." },
          { title: "Handover", body: "We walk you through the work and hand back the paperwork." },
        ],
        faqRefs: ["estimate-cost", "how-long-collision"],
      },
      {
        slug: "insurance-claims",
        name: "Insurance claims",
        answer:
          "You can bring a vehicle to us whether or not you are claiming. We prepare the estimate and documentation your insurer asks for.",
        fromPrice: null,
        duration: null,
        included: [
          "A written estimate in the format insurers expect",
          "Photographs of the damage",
          "Direct contact with your adjuster where you ask for it",
        ],
        signs: [
          "You have opened a claim and need a shop",
          "An adjuster has asked you for an estimate",
          "You are deciding whether claiming is worth it",
        ],
        steps: [
          { title: "Bring the vehicle in", body: "We photograph and measure the damage." },
          { title: "Estimate", body: "We write the estimate your insurer needs." },
          { title: "Approval", body: "Your insurer and you approve the work." },
          { title: "Repair and handover", body: "We repair the vehicle and close the file." },
        ],
        faqRefs: ["which-insurers", "claim-or-not"],
      },
      {
        slug: "dent-scratch-and-paint",
        name: "Dent, scratch and paint",
        answer:
          "Smaller damage that does not need a full panel replaced: dents, scuffs, scratches and localised paint work. We match to the factory colour code.",
        fromPrice: null,
        duration: null,
        included: [
          "Dent and scuff repair",
          "Colour matched to the vehicle's paint code",
          "Blending into the surrounding panels",
        ],
        signs: [
          "A parking knock or trolley scrape",
          "Scratches that have gone through the clear coat",
          "Surface rust starting at a stone chip",
        ],
        steps: [
          { title: "Estimate", body: "We check how deep the damage goes." },
          { title: "Approval", body: "You approve the price before work starts." },
          { title: "Repair", body: "The area is prepared, filled where needed and refinished." },
          { title: "Handover", body: "We check the match in daylight with you." },
        ],
        faqRefs: ["paint-match", "estimate-cost"],
      },
      {
        slug: "windshield-replacement",
        name: "Windshield replacement",
        answer:
          "We remove and replace cracked or chipped windshields. If your vehicle has a camera mounted to the glass, it is recalibrated afterwards in the same building.",
        fromPrice: null,
        duration: null,
        included: [
          "Glass removal and replacement",
          "New seals and mouldings where needed",
          "Camera recalibration where the vehicle needs it",
        ],
        signs: [
          "A crack that is spreading",
          "A chip in the driver's line of sight",
          "A windshield that leaks or whistles",
        ],
        steps: [
          { title: "Check the vehicle", body: "We confirm the glass part and whether a camera is mounted to it." },
          { title: "Approval", body: "You approve the price and the timing." },
          { title: "Replace", body: "The old glass comes out, the new glass goes in and cures." },
          { title: "Calibrate", body: "If a camera sits on the glass, we recalibrate and report." },
        ],
        faqRefs: ["glass-calibration", "how-long-glass"],
      },
    ],
  },
  {
    slug: "mechanical",
    name: "Mechanical",
    promise: "Brakes, tires, alignment and diagnostics for gas, hybrid and electric cars.",
    answer:
      "We service and repair the mechanical side of the vehicle, from brakes and tires to warning lights. We work on gas, hybrid and electric vehicles across North American, Asian and European makes.",
    photoAlt: "Photo: a vehicle on the hoist with the wheels off",
    children: [
      {
        slug: "brakes",
        name: "Brakes",
        answer:
          "We inspect pads, rotors, lines and fluid, then tell you what needs doing and what can wait. Nothing is replaced without your approval.",
        fromPrice: null,
        duration: null,
        included: ["Brake inspection", "Pad and rotor replacement", "Fluid check and bleed where needed"],
        signs: ["A squeal or grind when you brake", "A soft or sinking pedal", "The car pulls to one side under braking", "A brake warning light"],
        steps: [
          { title: "Inspect", body: "We measure pad and rotor wear and check the fluid." },
          { title: "Report", body: "We tell you what is worn and what is still within spec." },
          { title: "Approval", body: "You decide what gets done." },
          { title: "Replace and test", body: "We fit the parts and road-test the vehicle." },
        ],
        faqRefs: ["brake-cost", "wait-or-fix"],
      },
      {
        slug: "tires-and-balancing",
        name: "Tires and balancing",
        answer:
          "We fit, change and balance tires, and check the ones you have for wear and age. Balancing is done on every wheel we refit.",
        fromPrice: null,
        duration: null,
        included: ["Mount and dismount", "Wheel balancing", "Valve stems", "Tire pressure sensor check"],
        signs: ["A vibration through the wheel at speed", "Uneven wear across the tread", "A seasonal changeover", "Tread near the wear bars"],
        steps: [
          { title: "Check", body: "We measure tread depth and look at the wear pattern." },
          { title: "Approval", body: "You approve the tires and the price." },
          { title: "Fit and balance", body: "Wheels are fitted and balanced on the machine." },
          { title: "Torque and check", body: "Wheel nuts are torqued to spec and pressures set." },
        ],
        faqRefs: ["tire-cost", "wear-pattern"],
      },
      {
        slug: "wheel-alignment",
        name: "Wheel alignment",
        answer:
          "We measure camber, caster and toe against the manufacturer's figures and adjust them back into range. Alignment is also the first step before any camera calibration.",
        fromPrice: null,
        duration: null,
        included: ["Four-wheel measurement", "Adjustment back to the manufacturer's figures", "A printed before-and-after sheet"],
        signs: ["The car pulls to one side", "The steering wheel sits off-centre", "Tires wearing on one edge", "After hitting a pothole or a curb"],
        steps: [
          { title: "Measure", body: "The vehicle goes on the rack and we read the current angles." },
          { title: "Compare", body: "We compare the readings against the manufacturer's figures." },
          { title: "Approval", body: "You approve the adjustment before we make it." },
          { title: "Adjust and print", body: "We adjust, re-measure and give you the sheet." },
        ],
        faqRefs: ["alignment-cost", "alignment-before-calibration"],
      },
      {
        slug: "diagnostics-and-tune-ups",
        name: "Diagnostics and tune-ups",
        answer:
          "We read the fault codes, then test the parts those codes point at before replacing anything. A code is a starting point, not an answer.",
        fromPrice: null,
        duration: null,
        included: ["Full system scan", "Testing of the circuits and parts involved", "A written finding before any repair"],
        signs: ["A check engine light", "Rough idle or hesitation", "Fuel use has climbed", "The car is hard to start"],
        steps: [
          { title: "Scan", body: "We read every module, not just the engine." },
          { title: "Test", body: "We test what the codes point at before condemning a part." },
          { title: "Approval", body: "We tell you what we found and what it costs." },
          { title: "Repair and clear", body: "We repair, clear the codes and confirm the fix." },
        ],
        faqRefs: ["diagnostic-fee", "code-reader"],
      },
      {
        slug: "hybrid-and-ev-service",
        name: "Hybrid and EV service",
        answer:
          "We service hybrid and electric vehicles alongside gas ones: brakes, tires, alignment, suspension and diagnostics. High-voltage work is handled to the manufacturer's procedure.",
        fromPrice: null,
        duration: null,
        included: ["Brakes, tires, alignment and suspension", "Diagnostic scanning", "Battery and charging system checks [TBC: scope]"],
        signs: ["A warning light on a hybrid or EV", "Reduced range", "Brakes feeling different", "A service interval is due"],
        steps: [
          { title: "Scan", body: "We read the vehicle's systems including the high-voltage side." },
          { title: "Report", body: "We tell you what we found in plain language." },
          { title: "Approval", body: "You approve the work and the cost." },
          { title: "Repair", body: "We carry out the work to the manufacturer's procedure." },
        ],
        faqRefs: ["ev-warranty", "ev-scope"],
      },
      {
        slug: "safety-inspection",
        name: "Safety inspection and certificate",
        answer:
          "An Ontario Safety Standards Certificate inspection, needed when a vehicle changes hands or is re-registered. We tell you what passed, what failed and what it would cost to fix.",
        fromPrice: null,
        duration: null,
        included: ["The full inspection to the provincial standard", "A written pass or fail result", "A quote for anything that failed"],
        signs: ["You are selling a vehicle privately", "You are registering a vehicle in Ontario", "You are bringing a vehicle in from another province"],
        steps: [
          { title: "Book a slot", body: "Bring the vehicle and its ownership document." },
          { title: "Inspect", body: "We inspect to the provincial standard." },
          { title: "Report", body: "You get a pass, or a list of what failed with a price." },
          { title: "Certificate", body: "On a pass, the certificate is issued to you." },
        ],
        faqRefs: ["safety-cost", "safety-what-to-bring", "safety-fail"],
      },
      {
        slug: "structural-inspection",
        name: "Structural inspection",
        answer:
          "A structural inspection for a vehicle that has been rebuilt or has had significant damage. [TBC: confirm the shop is licensed for this and under which programme.]",
        fromPrice: null,
        duration: null,
        included: ["[TBC: confirm scope with the client]"],
        signs: ["A vehicle branded rebuilt", "A vehicle returning to the road after major damage"],
        steps: [
          { title: "Confirm eligibility", body: "We check what the vehicle needs. [TBC]" },
          { title: "Inspect", body: "[TBC]" },
          { title: "Report", body: "[TBC]" },
          { title: "Outcome", body: "[TBC]" },
        ],
        faqRefs: ["structural-scope"],
      },
    ],
  },
  {
    slug: "calibration",
    name: "Calibration",
    promise: "Cameras and sensors set back to the manufacturer's spec, with a report you keep.",
    answer:
      "Driver assistance cameras and sensors have to be recalibrated after glass replacement, body repair, alignment changes and some suspension work. We align the wheels first, then calibrate, and give you the report.",
    photoAlt: "Photo: a calibration target board set up in front of a vehicle",
    children: [
      {
        slug: "adas-camera-calibration",
        name: "ADAS camera calibration",
        answer:
          "We recalibrate forward-facing driver assistance cameras so that lane keeping, emergency braking and cruise control read the road correctly. The wheels are aligned first, because a camera aimed off a crooked chassis stays wrong.",
        fromPrice: null,
        duration: null,
        included: ["Pre-scan", "Wheel alignment check", "Static or dynamic calibration to the manufacturer's procedure", "Post-scan and a written report"],
        signs: ["After a windshield replacement", "After front-end collision repair", "After an alignment or suspension change", "A driver assistance warning on the dash"],
        steps: [
          { title: "Pre-scan", body: "We record every fault code before we start." },
          { title: "Align", body: "The wheels are checked and corrected first." },
          { title: "Calibrate", body: "Targets are set to the manufacturer's measurements and the camera is taught." },
          { title: "Report", body: "A post-scan and a written calibration report go to you." },
        ],
        faqRefs: ["when-calibration", "calibration-report", "alignment-before-calibration"],
      },
      {
        slug: "360-camera-calibration",
        name: "360 camera calibration",
        answer:
          "Surround-view systems use four or more cameras that have to agree with each other. We recalibrate them so the stitched overhead image lines up with the real world.",
        fromPrice: null,
        duration: null,
        included: ["Pre-scan", "Floor mat or target setup", "Calibration of each camera in the system", "Post-scan and a written report"],
        signs: ["The overhead view is misaligned or shows a seam", "After a mirror, bumper or tailgate repair", "After glass replacement on a vehicle with a mirror camera"],
        steps: [
          { title: "Pre-scan", body: "We record the fault codes and the camera status." },
          { title: "Set up", body: "Targets or mats are laid out to the manufacturer's pattern." },
          { title: "Calibrate", body: "Each camera is calibrated and the stitched image checked." },
          { title: "Report", body: "A post-scan and a written report go to you." },
        ],
        faqRefs: ["calibration-report", "surround-view"],
      },
      {
        slug: "for-body-shops-and-glass-installers",
        name: "For body shops and glass installers",
        answer:
          "We take alignment and calibration work from other shops. You bring the vehicle, we align and calibrate it, and you get the report for your file.",
        fromPrice: null,
        duration: null,
        included: ["Pre-scan and post-scan", "Wheel alignment", "Static or dynamic calibration", "A report in your customer's name"],
        signs: ["You fit glass but do not calibrate", "You repair bodies but subcontract calibration", "You need a report for an insurer's file"],
        steps: [
          { title: "Call ahead", body: "Tell us the make, model, year and what was done to it." },
          { title: "Drop off", body: "Bring the vehicle in. [TBC: turnaround]" },
          { title: "Align and calibrate", body: "We align first, then calibrate to the manufacturer's procedure." },
          { title: "Collect", body: "You collect the vehicle with the report." },
        ],
        faqRefs: ["trade-turnaround", "trade-makes"],
      },
    ],
  },
];

export const hubBySlug = Object.fromEntries(serviceHubs.map((h) => [h.slug, h]));

export const allServices = serviceHubs.flatMap((hub) =>
  hub.children.map((child) => ({ ...child, hub: hub.slug, hubName: hub.name })),
);
