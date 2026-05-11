export const thermodynamicsLessons = [
  {
    id: 'heat-transfer',
    title: 'Heat Transfer',
    subtitle: 'การถ่ายเทความร้อน',
    formula: 'Q = mcΔT  (Specific Heat)',
    explanation:
      'ความร้อน = มวล × ความร้อนจำเพาะ × การเปลี่ยนแปลงอุณหภูมิ',
    realWorld:
      'น้ำ 1 ลิตร (1000 g) ความร้อนจำเพาะ c = 4.2 J/g°C ให้ความร้อนเพิ่ม 10°C ต้องพลังงาน Q = 1000×4.2×10 = 42,000 J',
    calculation:
      'กาน้ำไฟฟ้า 2000 W ใช้เวลา 60 วิ พลังงาน = 2000×60 = 120,000 J ถ้าให้น้ำ 1 ลิตร ΔT = 120,000/(1000×4.2) ≈ 28.6°C',
  },
  {
    id: 'laws-thermodynamics',
    title: 'Laws of Thermodynamics',
    subtitle: 'กฎอุณหพลศาสตร์',
    formula: 'ΔU = Q - W  (First Law)  |  ΔS ≥ 0  (Second Law)',
    explanation:
      'กฎข้อ 1: พลังงานภายในเปลี่ยนแปลง = ความร้อนเข้า - งานที่ทำ กฎข้อ 2: เอนโทรปี (ความเสียหาย) ไม่เคยลดลง',
    realWorld:
      'เครื่องยนต์ไฟฟ้า: ความร้อน → งาน (ประสิทธิภาพ < 100%) เสมอมีพลังงาน "เสีย" เป็นความร้อนในบรรยากาศ',
    calculation:
      'เครื่องยนต์ได้ความร้อน 1000 J จากเชื้อเพลิง ทำงาน 400 J ความร้อนเสีย = 600 J ประสิทธิภาพ = 400/1000 = 40%',
  },
  {
    id: 'entropy',
    title: 'Entropy & Disorder',
    subtitle: 'เอนโทรปี และความเสียหาย',
    formula: 'S = k ln(Ω)  (Boltzmann)',
    explanation:
      'เอนโทรปี = ความวุ่นวายของระบบ ระบบลงไปสู่สภาวะที่มีเอนโทรปีสูง (เสมอ)',
    realWorld:
      'ก้อนน้ำแข็ง หลอม → น้ำ → ไอน้ำ เอนโทรปีเพิ่มขึ้น กระบวนการกลับไม่เป็นไปได้อย่างเดียว',
    calculation:
      'การแพร่กระจายของกลิ่น (gas) ในห้อง เอนโทรปีมีแนวโน้มเพิ่มขึ้นจนกว่าจะกระจายทั่วห้อง',
  },
  {
    id: 'states-matter',
    title: 'States of Matter',
    subtitle: 'สถานะของสสาร',
    formula: 'PV = nRT  (Ideal Gas Law)',
    explanation:
      'ความดัน × ปริมาตร = จำนวนโมล × ค่าคงที่ × อุณหภูมิ ใช้สำหรับแก๊ส',
    realWorld:
      'ลูกโป่งบอลลูน: ถ้ามีน้ำแข็ง + แล็คทิก → ตัดสินใจจากการระเหิด (gas) → ปริมาณน้ำแข็งลดลง เอนโทรปีลดจะได้พลังงาน (endothermic)',
    calculation:
      'แก๊สในห้อง: P = 1 atm, V = 1 m³ = 1000 L, T = 300 K (27°C), n = ? จาก PV = nRT → n ≈ 40 mol',
  },
]

export const thermodynamicsExamples = [
  {
    name: 'Boiling Water (น้ำเดือด)',
    type: 'Phase Change',
    specs: {
      'starting temp': '20°C',
      'boiling point': '100°C ที่ 1 atm',
      'energy to boil': '1 kg: 100×4.2k + 2260k = 2,682 kJ',
      'latent heat': 'L_v = 2260 kJ/kg',
    },
    aero: 'น้ำร้อน 100°C ยังต้องพลังงานเพิ่ม 2260 kJ/kg เพื่อกลายเป็นไอ (latent heat)',
  },
  {
    name: 'Refrigerator (ตู้เย็น)',
    type: 'Thermodynamic Cycle',
    specs: {
      'inside temp': '-18°C (255 K)',
      'outside temp': '25°C (298 K)',
      'COP': 'ประมาณ 3-4 (ดึงพลังงาน 3 หน่วย ใช้ 1 หน่วย)',
      'cycle type': 'Vapor Compression Cycle',
    },
    aero: 'ตู้เย็นดึงความร้อนจากด้านใน นำออก ยังบรรยากาศ ต้องเครื่องอัด (compressor)',
  },
  {
    name: 'Car Engine (เครื่องยนต์รถ)',
    type: 'Combustion Engine',
    specs: {
      'fuel energy': '~43-46 MJ/kg',
      'efficiency': '25-35%',
      'temperature': 'ไม่เกิน 3000 K',
      'exhaust': 'CO₂, H₂O, pollutants',
    },
    aero: 'เครื่องยนต์เผาเชื้อเพลิง 60-75% พลังงานสูญเสียเป็นความร้อนและเสียง',
  },
  {
    name: 'Melting Ice (น้ำแข็งละลาย)',
    type: 'Heat Absorption',
    specs: {
      'mass': '1 kg',
      'melting temp': '0°C (ค่าคงที่)',
      'latent heat': '334 kJ/kg',
      'total energy': '334 kJ to melt (ไม่อุ่นขึ้น)',
    },
    aero: 'น้ำแข็ง 0°C ต้องพลังงาน 334 kJ/kg เพื่อกลายเป็นน้ำ 0°C (ไม่เปลี่ยนอุณหภูมิ)',
  },
]

  export const thermodynamicsCalculators = [
    {
      title: "Heat Energy (Q = mcΔT)",
      description: "Calculate heat energy needed to change temperature",
      formula: "Q = m × c × ΔT",
      inputs: [
        { name: "mass", label: "Mass", unit: "kg", defaultValue: 1 },
        { name: "specificHeat", label: "Specific Heat", unit: "J/(kg·K)", defaultValue: 4186 },
        { name: "deltaT", label: "Temperature Change (ΔT)", unit: "K or °C", defaultValue: 10 },
      ],
      calculate: (values: Record<string, number>) => values.mass * values.specificHeat * values.deltaT,
      resultLabel: "Heat Energy",
      resultUnit: "J (Joules)",
    },
    {
      title: "Thermal Power",
      description: "Calculate power from heat energy and time (P = Q/t)",
      formula: "P = Q / t",
      inputs: [
        { name: "heatEnergy", label: "Heat Energy", unit: "J", defaultValue: 50000 },
        { name: "time", label: "Time", unit: "s", defaultValue: 100, min: 1 },
      ],
      calculate: (values: Record<string, number>) => values.heatEnergy / values.time,
      resultLabel: "Power",
      resultUnit: "W (Watts)",
    },
    {
      title: "Temperature Conversion",
      description: "Convert between Celsius and Fahrenheit",
      formula: "°F = (°C × 9/5) + 32",
      inputs: [
        { name: "celsius", label: "Temperature", unit: "°C", defaultValue: 100 },
      ],
      calculate: (values: Record<string, number>) => (values.celsius * 9/5) + 32,
      resultLabel: "Temperature in Fahrenheit",
      resultUnit: "°F",
    },
  ]
