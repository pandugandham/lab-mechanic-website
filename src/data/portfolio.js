// src/data/portfolio.js
// Sample portfolio entries for the Work Details page
// Requirements: 5.2, 14.3 — at least one entry per equipment category
// Categories: Microscope, Hot Air Oven, Incubator and B.O.D Incubator,
//             Water Bath, Electrical Balance, pH Meter and Colorimeter and Tintometer,
//             Pharmacy Lab Equipment

export { equipmentCategories } from "./services.js";

export const portfolioItems = [
  {
    id: "portfolio-001",
    equipmentName: "Olympus CX23 Binocular Microscope",
    category: "Microscope",
    problemIdentified:
      "Blurry image at high magnification; objective lens contaminated with immersion oil residue and coarse focus knob stiff.",
    repairWorkDone:
      "Cleaned all objective lenses with lens tissue and optical cleaning solution. Lubricated coarse and fine focus mechanisms. Realigned condenser for optimal Köhler illumination.",
    partsAddressed: [
      "Objective lenses (4x, 10x, 40x, 100x)",
      "Coarse focus knob",
      "Fine focus knob",
      "Condenser assembly",
    ],
    image: "/assets/images/microscope.webp",
    beforeImage: "",
    afterImage: "",
    finalStatus: "Completed Successfully",
  },
  {
    id: "portfolio-002",
    equipmentName: "Narang Scientific Hot Air Oven (Model NHO-250)",
    category: "Hot Air Oven",
    problemIdentified:
      "Oven not reaching set temperature; temperature display showing erratic readings. Heating element suspected faulty.",
    repairWorkDone:
      "Replaced faulty heating element. Repaired thermostat calibration. Inspected and re-secured all internal wiring connections. Verified temperature accuracy across full range.",
    partsAddressed: [
      "Heating element",
      "Thermostat",
      "Temperature controller",
      "Internal wiring",
    ],
    image: "/assets/images/machine.webp",
    beforeImage: "",
    afterImage: "",
    finalStatus: "Completed Successfully",
  },
  {
    id: "portfolio-003",
    equipmentName: "Remi Laboratory Incubator (Model RI-125)",
    category: "Incubator and B.O.D Incubator",
    problemIdentified:
      "Temperature fluctuating beyond acceptable range (±2°C). B.O.D incubator cooling cycle not activating properly.",
    repairWorkDone:
      "Replaced faulty temperature sensor. Repaired cooling relay switch. Recalibrated temperature controller. Verified stable temperature maintenance over 24-hour test cycle.",
    partsAddressed: [
      "Temperature sensor (PT100)",
      "Cooling relay switch",
      "Temperature controller board",
      "Door gasket seal",
    ],
    image: "/assets/images/machine.webp",
    beforeImage: "",
    afterImage: "",
    finalStatus: "Completed Successfully",
  },
  {
    id: "portfolio-004",
    equipmentName: "Julabo SW-23 Shaking Water Bath",
    category: "Water Bath",
    problemIdentified:
      "Water bath not heating; display showing error code E3. Shaking mechanism also intermittently stopping.",
    repairWorkDone:
      "Replaced burnt-out immersion heater. Repaired thermostat sensor connection. Serviced shaking motor and replaced worn drive belt. Cleaned tank and checked for leaks.",
    partsAddressed: [
      "Immersion heater",
      "Thermostat sensor",
      "Shaking motor",
      "Drive belt",
      "Tank seal",
    ],
    image: "/assets/images/machine.webp",
    beforeImage: "",
    afterImage: "",
    finalStatus: "Completed Successfully",
  },
  {
    id: "portfolio-005",
    equipmentName: "Sartorius Quintix 213-1S Analytical Balance",
    category: "Electrical Balance",
    problemIdentified:
      "Balance displaying inconsistent readings; drift of ±0.05g observed. Internal calibration failing with error code CAL-ERR.",
    repairWorkDone:
      "Cleaned and serviced load cell sensor. Replaced damaged display ribbon cable. Performed internal calibration using certified reference weights. Verified linearity across full weighing range.",
    partsAddressed: [
      "Load cell sensor",
      "Display ribbon cable",
      "Calibration weights (internal)",
      "Draft shield hinges",
    ],
    image: "/assets/images/weight_balance.webp",
    beforeImage: "",
    afterImage: "",
    finalStatus: "Completed Successfully",
  },
  {
    id: "portfolio-006",
    equipmentName: "Systronics pH Meter Model 361",
    category: "pH Meter and Colorimeter and Tintometer",
    problemIdentified:
      "pH meter giving incorrect readings; electrode response slow and unstable. Colorimeter lamp flickering during measurements.",
    repairWorkDone:
      "Replaced aged pH electrode. Cleaned and recalibrated the meter using pH 4.0, 7.0, and 9.2 buffer solutions. Replaced colorimeter lamp and cleaned optical path. Verified reading accuracy.",
    partsAddressed: [
      "pH electrode",
      "Reference electrode",
      "Colorimeter lamp",
      "Optical filter assembly",
      "Calibration buffers",
    ],
    image: "/assets/images/tintometer.webp",
    beforeImage: "",
    afterImage: "",
    finalStatus: "Completed Successfully",
  },
  {
    id: "portfolio-007",
    equipmentName: "Tablet Dissolution Tester (Electrolab TDT-08L)",
    category: "Pharmacy Lab Equipment",
    problemIdentified:
      "Dissolution tester motor speed inconsistent; RPM not maintaining set value. Temperature probe giving out-of-range readings.",
    repairWorkDone:
      "Inspected and replaced motor speed controller board. Recalibrated RPM sensor. Replaced faulty temperature probe. Verified all 8 vessel positions for consistent speed and temperature.",
    partsAddressed: [
      "Motor speed controller board",
      "RPM sensor",
      "Temperature probe",
      "Drive shaft coupling",
    ],
    image: "/assets/images/machine.webp",
    beforeImage: "",
    afterImage: "",
    finalStatus: "Completed Successfully",
  },
];
