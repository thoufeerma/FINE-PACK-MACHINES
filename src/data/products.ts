export const products = [
  {
    id: "continuous-band-sealer",
    name: "Continuous Band Sealer",
    slug: "continuous-band-sealer",
    image: "/images/continuous-band-sealer.webp",
    description: "High-speed continuous sealing for a wide range of industrial packaging materials.",
    features: [
      "Adjustable conveyor speed and temperature control",
      "Embossing attachment for batch coding",
      "Suitable for PP, PE, Aluminum foil, and laminates",
      "Heavy-duty industrial build for 24/7 operation"
    ],
    specifications: [
      { label: "Sealing Speed", value: "0-12 m/min" },
      { label: "Sealing Width", value: "6-12 mm" },
      { label: "Temperature Range", value: "0-300 °C" },
      { label: "Power Supply", value: "220V / 50Hz" }
    ],
    applications: ["Food items", "Chemicals", "Hardware parts", "Pharmaceuticals"]
  },
  {
    id: "vacuum-packaging-machine",
    name: "Vacuum Packaging Machine",
    slug: "vacuum-packaging-machine",
    image: "/images/vacuum-packaging-machine.webp",
    description: "Extend product shelf life with powerful, reliable vacuum sealing technology.",
    features: [
      "Deep vacuum chamber for large packages",
      "Digital control panel for precise vacuum and sealing time",
      "Transparent acrylic lid for process observation",
      "Food-grade stainless steel construction"
    ],
    specifications: [
      { label: "Vacuum Pump Capacity", value: "20 m³/h" },
      { label: "Sealing Bar Length", value: "400 mm (x2)" },
      { label: "Cycle Time", value: "15-30 seconds" },
      { label: "Power Supply", value: "220V / 50Hz" }
    ],
    applications: ["Meat & Poultry", "Dairy products", "Electronic components", "Medical supplies"]
  },
  {
    id: "pedal-sealing-machine",
    name: "Pedal Sealing Machine",
    slug: "pedal-sealing-machine",
    image: "/images/pedal-sealing-machine.webp",
    description: "Heavy-duty pedal-operated sealing for consistent and robust industrial seals.",
    features: [
      "Hands-free operation for higher efficiency",
      "Impulse sealing technology for instant heating",
      "Adjustable heating timer for different materials",
      "Sturdy metallic stand with height adjustment"
    ],
    specifications: [
      { label: "Sealing Length", value: "300 - 600 mm" },
      { label: "Sealing Width", value: "2 - 5 mm" },
      { label: "Heating Time", value: "0.2 - 2 seconds" },
      { label: "Operation Type", value: "Foot Pedal (Impulse)" }
    ],
    applications: ["Retail packaging", "Garments", "Hardware packaging", "Bulk bags"]
  },
  {
    id: "automatic-pouch-sealer",
    name: "Automatic Pouch Sealer",
    slug: "automatic-pouch-sealer",
    image: "/images/automatic-pouch-sealer.webp",
    description: "Fully automated pouch sealing designed for maximum output and minimal downtime.",
    features: [
      "Automated feeding and sealing process",
      "Integrated date and batch coder",
      "Precise temperature controllers",
      "Modular design for easy maintenance"
    ],
    specifications: [
      { label: "Production Speed", value: "Up to 60 pouches/min" },
      { label: "Pouch Size Range", value: "Width: 50-200mm, Length: 50-300mm" },
      { label: "Control System", value: "PLC with Touch Screen" },
      { label: "Air Consumption", value: "0.5 m³/min @ 6 bar" }
    ],
    applications: ["FMCG products", "Spices and powders", "Snack foods", "Liquid pouches"]
  }
]
