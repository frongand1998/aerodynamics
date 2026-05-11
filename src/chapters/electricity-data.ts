export const electricityLessons = [
  {
    id: 'coulomb-law',
    title: "Coulomb's Law",
    subtitle: 'กฎของคูลอมบ์',
    formula: 'F = k(q₁q₂)/r²  |  k = 8.99×10⁹ N·m²/C²',
    explanation:
      'แรงระหว่างประจุ 2 ตัว เป็นสัดส่วนกับผลคูณของประจุ และเป็นสัดส่วนผกผันกับระยะทางกำลังสอง',
    realWorld:
      'อิเล็กตรอน (-) และโปรตอน (+) ดึงดูดกัน สร้างแรง cohesive ที่ดึง atomic nucleus',
    calculation:
      'q₁ = +1 μC, q₂ = -2 μC, r = 0.01 m → F = 8.99×10⁹ × (1×10⁻⁶ × 2×10⁻⁶) / (0.01)² = 179.8 N',
  },
  {
    id: 'electric-circuits',
    title: 'Electric Circuits',
    subtitle: 'วงจรไฟฟ้า',
    formula: 'V = IR  (Ohm\'s Law)  |  P = VI = I²R = V²/R',
    explanation:
      'แรงดัน = กระแส × ความต้านทาน พลังงาน = แรงดัน × กระแส',
    realWorld:
      'หลอดไฟ 60W ที่ 220V กระแส I = 60/220 ≈ 0.27 A ความต้านทาน R = 220/0.27 ≈ 815 Ω',
    calculation:
      'มอเตอร์ 5A ที่ 220V แรงดัน = 220 V, กำลัง P = 220×5 = 1100 W = 1.1 kW',
  },
  {
    id: 'magnetic-fields',
    title: 'Magnetic Fields',
    subtitle: 'สนามแม่เหล็ก',
    formula: 'F = BIL sin(θ)  |  B = μ₀I/(2πr)',
    explanation:
      'แรงบนตัวนำที่มีกระแสในสนามแม่เหล็ก = B × I × L สนามแม่เหล็กเพิ่มขึ้นเมื่อกระแสเพิ่มขึ้น',
    realWorld:
      'มอเตอร์ไฟฟ้า: กระแส → สนามแม่เหล็ก → แรง → หมุน',
    calculation:
      'เสนลวด 0.5 m, กระแส 10 A, B = 2 T, 90° → F = 2×10×0.5 = 10 N',
  },
  {
    id: 'induction',
    title: 'Electromagnetic Induction',
    subtitle: 'การเหนี่ยวนำแม่เหล็กไฟฟ้า',
    formula: 'ε = -dΦ/dt  (Faraday)',
    explanation:
      'แรงดันเหนี่ยวนำ = - อัตราการเปลี่ยนฟลักซ์แม่เหล็ก ฐาน generator และ transformer',
    realWorld:
      'เครื่องกำเนิดไฟฟ้า: หมุนขดลวด → สนามแม่เหล็กเปลี่ยน → EMF induced → ไฟฟ้า AC',
    calculation:
      'Φ เปลี่ยนจาก 0 เป็น 1 Weber ใน 0.01 s → ε = 1/0.01 = 100 V',
  },
]

export const electricityExamples = [
  {
    name: 'Battery & Resistor (แบตเตอรี่และตัวต้านทาน)',
    type: 'Simple Circuit',
    specs: {
      voltage: '9V battery',
      resistance: '30Ω resistor',
      current: 'I = V/R = 9/30 = 0.3 A',
      power: 'P = VI = 9×0.3 = 2.7 W',
    },
    aero: 'แบตเตอรี่ 9V → ตัวต้านทาน 30Ω → กระแส 0.3 A → พลังงาน 2.7 W (อุ่นขึ้น)',
  },
  {
    name: 'Light Bulb (หลอดไฟ)',
    type: 'Resistive Load',
    specs: {
      rated: '60W at 220V',
      current: 'I = 60/220 ≈ 0.27 A',
      resistance: 'R = 220/0.27 ≈ 815 Ω',
      lifetime: '≈ 1000 hours',
    },
    aero: 'ไฟ 60W ที่ 220V → ความต้านทาน 815 Ω → ร้อน → ปล่อยแสง',
  },
  {
    name: 'AC Motor (มอเตอร์ AC)',
    type: 'Magnetic Force',
    specs: {
      voltage: '220V AC',
      power: 'typically 1 kW - 5 kW',
      frequency: '50 Hz (รอบ/วินาที)',
      torque: '~ 10 N·m for 1kW',
    },
    aero: 'มอเตอร์ AC: กระแสเปลี่ยนทิศ → สนามแม่เหล็กหมุน → แรง → ส่งสปิน',
  },
  {
    name: 'Transformer (หม้อแปลง)',
    type: 'Induction Device',
    specs: {
      'primary voltage': '220V',
      'secondary voltage': '12V (step-down)',
      'turns ratio': '220/12 ≈ 18:1',
      power: 'P_in ≈ P_out (lossless)',
    },
    aero: 'หม้อแปลง 220V→12V ปรัก 18:1 → กระแส ×18 ยาง (V↓ → I↑)',
  },
]
  export const electricityCalculators = [
    {
      title: "Ohm's Law (V = IR)",
      description: "Calculate voltage, current, or resistance",
      formula: "V = I × R",
      inputs: [
        { name: "current", label: "Current", unit: "A (Amperes)", defaultValue: 2 },
        { name: "resistance", label: "Resistance", unit: "Ω (Ohms)", defaultValue: 220 },
      ],
      calculate: (values: Record<string, number>) => values.current * values.resistance,
      resultLabel: "Voltage",
      resultUnit: "V (Volts)",
    },
    {
      title: "Electrical Power (P = VI)",
      description: "Calculate power from voltage and current",
      formula: "P = V × I",
      inputs: [
        { name: "voltage", label: "Voltage", unit: "V", defaultValue: 220 },
        { name: "current", label: "Current", unit: "A", defaultValue: 5 },
      ],
      calculate: (values: Record<string, number>) => values.voltage * values.current,
      resultLabel: "Power",
      resultUnit: "W (Watts)",
    },
    {
      title: "Coulomb's Law Force",
      description: "Calculate force between charged objects",
      formula: "F = k × (q₁ × q₂) / r²",
      inputs: [
        { name: "charge1", label: "Charge 1", unit: "C", defaultValue: 0.000001 },
        { name: "charge2", label: "Charge 2", unit: "C", defaultValue: 0.000002 },
        { name: "distance", label: "Distance", unit: "m", defaultValue: 0.5 },
      ],
      calculate: (values: Record<string, number>) => (8.99e9 * values.charge1 * values.charge2) / (values.distance * values.distance),
      resultLabel: "Force",
      resultUnit: "N (Newtons)",
    },
  ]
