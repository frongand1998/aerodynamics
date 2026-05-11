export const aerodynamicsLessons = [
  {
    id: 'lift-generation',
    title: 'Lift Generation',
    subtitle: 'การเกิดแรงยก',
    formula: 'L = ½ρv²SCₗ',
    explanation:
      'แรงยก (Lift) เกิดจากความต่างความดันระหว่างหน้าปีกและหลังปีก เมื่ออากาศไหลผ่านปีกบินเร็ว ความดันจะลดลง (Bernoulli Principle)',
    realWorld:
      'เครื่องบินโดยสารต้องสร้างแรงยก = น้ำหนักเครื่องบิน (400,000 N) เพื่อลอยขึ้น ปีกขนาด 120 m² + ความเร็ว 60 m/s = ยก!',
    calculation:
      'เครื่องบิน ปีก 120 m² ที่ความสูง sea level (ρ = 1.225 kg/m³) บิน 60 m/s Cₗ=1.2 → L = ½×1.225×60²×120×1.2 ≈ 500,000 N',
  },
  {
    id: 'drag-forces',
    title: 'Drag Forces',
    subtitle: 'แรงต้านอากาศ',
    formula: 'D = ½ρv²SCd',
    explanation:
      'แรงต้าน (Drag) คือแรงสไตรขนานกับการไหลของอากาศ มี 2 ประเภท: form drag (รูปร่าง) และ friction drag (ความเสียดทาน)',
    realWorld:
      'เวลาออกหน้าต่างรถบิน แรงดึงมือของเราเพิ่มขึ้นมากเพราะความเร็ว ด้วย D ∝ v²',
    calculation:
      'ลูกบาสบิน 0.24 m² cross-section, ความเร็ว 20 m/s, Cd ≈ 0.5 → D = ½×1.225×20²×0.24×0.5 ≈ 12 N',
  },
  {
    id: 'stall-speed',
    title: 'Stall and Stall Speed',
    subtitle: 'การสตอลล์และความเร็วสตอลล์',
    formula: 'v_stall = √(2W/(ρSCₗ_max))',
    explanation:
      'Stall เกิดเมื่อมุมปีกสูงเกินไป ปีกไม่สามารถสร้างแรงยกได้ ความเร็วต่ำสุดที่ยังบินได้คือ stall speed',
    realWorld:
      'เครื่องบินเชิงสัญญา stall ที่ ~50 knots เครื่องบินโดยสาร ~150 knots ถ้าความเร็วลดลงต่ำกว่านี้ ปีกสูญเสียแรงยก → ตกลง',
    calculation:
      'เครื่องบิน 400,000 N, wing 120 m², Clmax 1.8, ρ 1.225 → v_s = √(2×400000/(1.225×120×1.8)) ≈ 37 m/s ≈ 133 km/h',
  },
  {
    id: 'aerodynamic-efficiency',
    title: 'Aerodynamic Efficiency',
    subtitle: 'ประสิทธิภาพแอโรไดนามิก',
    formula: 'L/D = Cₗ/Cd (Glide Ratio)',
    explanation:
      'ประสิทธิภาพแอโรไดนามิก = อัตราส่วนแรงยกต่อแรงต้าน ยิ่งสูง ยิ่งประหยัดน้ำมัน ดีต่อระยะ และเวลาบิน',
    realWorld:
      'ปลอดระเหย glider (เครื่องบินไร้เครื่องยนต์) L/D ≈ 40 บินลง 1 ม. เดินหน้า 40 ม. เครื่องบินโดยสารเพราะ L/D ≈ 15-20',
    calculation:
      'ถ้า Cₗ = 1.2 และ Cd = 0.03 → L/D = 1.2/0.03 = 40 ดีมาก! นั่นคือกลิดเดอร์',
  },
]

export const aerodynamicsExamples = [
  {
    name: 'Airplane Wing (ปีกเครื่องบิน)',
    type: 'Lift Generation',
    specs: {
      'wing area': '120-130 m² (for B747)',
      'shape': 'airfoil section, camber top surface',
      'lift at cruise': '~400 kN (balances weight)',
      'cruise speed': '490 knots ≈ 250 m/s',
    },
    aero: 'ปีกเครื่องบินมีหลังปีกโค้ง (camber) ช่วยให้ air ไหลไปด้านหลัง → ลด pressure → lift',
  },
  {
    name: 'Bird Wing (ปีกนก)',
    type: 'Natural Aerodynamics',
    specs: {
      'feather arrangement': 'overlapped, cambered shape',
      'wing loading': '~0.1-0.5 kg/m² (much lighter than airplanes)',
      'flapping frequency': '5-20 Hz (depending on bird size)',
      'control': 'feather rotation, twist, flap angle',
    },
    aero: 'นกบินด้วย flapping (active thrust) ไม่ใช่ gliding เหมือนเครื่องบิน มีความคล่องตัวสูง',
  },
  {
    name: 'Formula 1 Car Downforce (แรงกดลง)',
    type: 'Inverted Lift',
    specs: {
      'downforce': 'up to 5x car weight (~15 kN)',
      'top speed': '350+ km/h',
      'drag coefficient': 'Cd ≈ 1.0-1.1 (high for downforce)',
      'wing angle': 'adjustable front/rear wing',
    },
    aero: 'F1 ใช้ inverted airfoil (downforce wing) ดึงรถลงมา grip → เร่งเร็วมุมขึ้นได้ drag ต่อ สมดุล power',
  },
  {
    name: 'Rocket Engine (เครื่องยนต์จรวด)',
    type: 'High-speed Ejection',
    specs: {
      'exhaust velocity': '2000-4500 m/s',
      'mass flow rate': '~ 100-1000 kg/s',
      'thrust': 'F = ṁ × v_exhaust = 100 × 3500 = 350,000 N',
      'application': 'Space launch, orbit insertion',
    },
    aero: 'จรวด F = ṁv exhaust → ยกตัวเอง momentum transfer',
  },
]

export const aerodynamicsCalculators = [
  {
    title: "Lift Force (L = ½ρv²SCₗ)",
    description: "Calculate lift from air density, velocity, and coefficient",
    formula: "L = ½ × ρ × v² × S × C_L",
    inputs: [
      { name: "density", label: "Air Density", unit: "kg/m³", defaultValue: 1.225 },
      { name: "velocity", label: "Velocity", unit: "m/s", defaultValue: 60 },
      { name: "wingArea", label: "Wing Area", unit: "m²", defaultValue: 120 },
      { name: "liftCoeff", label: "Lift Coefficient (C_L)", unit: "(dimensionless)", defaultValue: 1.2 },
    ],
    calculate: (values: Record<string, number>) => 0.5 * values.density * values.velocity * values.velocity * values.wingArea * values.liftCoeff,
    resultLabel: "Lift Force",
    resultUnit: "N (Newtons)",
  },
  {
    title: "Drag Force (D = ½ρv²SCₐ)",
    description: "Calculate drag from air density, velocity, and coefficient",
    formula: "D = ½ × ρ × v² × S × C_D",
    inputs: [
      { name: "density", label: "Air Density", unit: "kg/m³", defaultValue: 1.225 },
      { name: "velocity", label: "Velocity", unit: "m/s", defaultValue: 60 },
      { name: "refArea", label: "Reference Area", unit: "m²", defaultValue: 10 },
      { name: "dragCoeff", label: "Drag Coefficient (C_D)", unit: "(dimensionless)", defaultValue: 0.03 },
    ],
    calculate: (values: Record<string, number>) => 0.5 * values.density * values.velocity * values.velocity * values.refArea * values.dragCoeff,
    resultLabel: "Drag Force",
    resultUnit: "N (Newtons)",
  },
  {
    title: "Stall Speed (v_s = √(2W/ρSCₗ_max))",
    description: "Calculate minimum speed before stall",
    formula: "v_s = √(2W / (ρ × S × C_L_max))",
    inputs: [
      { name: "weight", label: "Weight", unit: "N", defaultValue: 400000 },
      { name: "density", label: "Air Density", unit: "kg/m³", defaultValue: 1.225 },
      { name: "wingArea", label: "Wing Area", unit: "m²", defaultValue: 120 },
      { name: "maxLiftCoeff", label: "Max Lift Coefficient", unit: "(dimensionless)", defaultValue: 1.8 },
    ],
    calculate: (values: Record<string, number>) => Math.sqrt((2 * values.weight) / (values.density * values.wingArea * values.maxLiftCoeff)),
    resultLabel: "Stall Speed",
    resultUnit: "m/s",
  },
]
