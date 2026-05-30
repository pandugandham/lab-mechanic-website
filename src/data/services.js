// src/data/services.js
// Service categories and repair task lists for the Lab Mechanic website
// Requirements: 4.1–4.9, 13.5, 13.6

export const equipmentCategories = [
  "Microscope",
  "Hot Air Oven",
  "Incubator and B.O.D Incubator",
  "Water Bath",
  "Electrical Balance",
  "pH Meter and Colorimeter and Tintometer",
  "Pharmacy Lab Equipment",
];

export const services = [
  {
    id: "microscope-repair",
    title: "Microscope Repair",
    description:
      "Professional repair and servicing of optical and digital microscopes used in schools, colleges, hospitals, and research laboratories.",
    icon: "microscope",
    image: "/assets/images/microscope.webp",
    category: "Microscope",
    tasks: [
      "Lens cleaning",
      "Focus adjustment",
      "Light checking",
      "Alignment support",
      "Mechanical servicing",
    ],
  },
  {
    id: "hot-air-oven-repair",
    title: "Hot Air Oven Repair",
    description:
      "Expert repair and maintenance of hot air ovens used for sterilization and drying in laboratory and pharmacy settings.",
    icon: "oven",
    image: "/assets/images/machine.webp",
    category: "Hot Air Oven",
    tasks: [
      "Heating issue fixing",
      "Thermostat repair",
      "Temperature checking",
      "Wiring inspection",
    ],
  },
  {
    id: "incubator-bod-repair",
    title: "Incubator and B.O.D Incubator Repair",
    description:
      "Specialized repair and calibration of incubators and Biochemical Oxygen Demand (B.O.D) incubators for precise temperature-controlled environments.",
    icon: "incubator",
    image: "/assets/images/machine.webp",
    category: "Incubator and B.O.D Incubator",
    tasks: [
      "Temperature control repair",
      "Sensor checking",
      "Heating and cooling troubleshooting",
      "Calibration support",
    ],
  },
  {
    id: "water-bath-repair",
    title: "Water Bath Repair",
    description:
      "Reliable repair and maintenance of water baths used for sample incubation and temperature-sensitive laboratory procedures.",
    icon: "water-bath",
    image: "/assets/images/machine.webp",
    category: "Water Bath",
    tasks: [
      "Heater issue repair",
      "Thermostat inspection",
      "Electrical issue fixing",
      "Tank maintenance",
    ],
  },
  {
    id: "electrical-balance-repair",
    title: "Electrical Balance Repair",
    description:
      "Precision repair and calibration of analytical and top-loading electrical balances to ensure accurate measurements.",
    icon: "balance",
    image: "/assets/images/weight_balance.webp",
    category: "Electrical Balance",
    tasks: [
      "Sensor checking",
      "Calibration support",
      "Display repair",
      "Accuracy troubleshooting",
    ],
  },
  {
    id: "ph-meter-colorimeter-repair",
    title: "pH Meter and Colorimeter and Tintometer Repair",
    description:
      "Expert repair and calibration of pH meters, colorimeters, and tintometers for accurate chemical and optical measurements.",
    icon: "ph-meter",
    image: "/assets/images/tintometer.webp",
    category: "pH Meter and Colorimeter and Tintometer",
    tasks: [
      "Sensor issue checking",
      "Reading accuracy support",
      "Calibration",
      "Display troubleshooting",
    ],
  },
  {
    id: "pharmacy-lab-repair",
    title: "Pharmacy Lab Equipment Repair",
    description:
      "Comprehensive repair and maintenance of pharmacy laboratory equipment to ensure compliance and operational reliability.",
    icon: "pharmacy",
    image: "/assets/images/machine.webp",
    category: "Pharmacy Lab Equipment",
    tasks: [
      "Equipment inspection",
      "Troubleshooting",
      "Maintenance support",
      "Replacement of damaged parts",
    ],
  },
];

export const additionalServices = [
  "Preventive maintenance",
  "Electrical troubleshooting",
  "Mechanical repair support",
  "Equipment inspection",
  "Calibration support",
  "On-call repair service",
];
