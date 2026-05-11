export const mechanicsLessons = [
  {
    id: 'newtons-laws',
    title: "Newton's Laws of Motion",
    subtitle: 'กฎข้อที่ 1, 2, 3 ของนิวตัน',
    formula: 'F = ma  (Second Law)',
    explanation:
      'วัตถุจะเปลี่ยนความเร็วก็ต่อเมื่อมีแรงที่ไม่สมดุลกระทำ แรง = มวล × ความเร่ง',
    realWorld:
      'รถที่ดุนเหนือพื้นถนน แรงที่มากขึ้น = ความเร่งมากขึ้น (และเบาลง ความเร่งก็มากขึ้น)',
    calculation:
      'รถมวล 1000 kg ให้แรง 5000 N → ความเร่ง a = 5000/1000 = 5 m/s²',
  },
  {
    id: 'kinematics',
    title: 'Kinematics',
    subtitle: 'สมการการเคลื่อนที่',
    formula: 'v = u + at  |  s = ut + ½at²  |  v² = u² + 2as',
    explanation:
      'การเคลื่อนที่ด้วยความเร่งคงที่สามารถบอกได้จากตำแหน่ง ความเร็ว และเวลา',
    realWorld:
      'ลูกบอลหล่นจากหลังคา ใช้เวลา 2 วินาทีกระทบพื้น ถ้า g = 10 m/s² ระยะความสูงคือ s = ½×10×2² = 20 ม.',
    calculation:
      'เครื่องบินเพิ่มความเร็วจาก 0 เป็น 80 m/s ใน 10 วิ → a = 80/10 = 8 m/s² → ระยะทาง s = ½×8×10² = 400 ม.',
  },
  {
    id: 'work-energy',
    title: 'Work & Energy',
    subtitle: 'งานและพลังงาน',
    formula: 'W = F·s  |  KE = ½mv²  |  PE = mgh',
    explanation:
      'งานทำให้พลังงานเพิ่มขึ้น พลังงานจลน์ = ½×มวล×ความเร็ว² พลังงานศักย์ = มวล×แรงโน้มถ่วง×ความสูง',
    realWorld:
      'คนหนัก 60 kg นั่งบนตึก 3 ชั้น (10 ม.) มีพลังงานศักย์ = 60×10×10 = 6000 J เท่ากับงานที่ต้องทำเพื่อยกขึ้น',
    calculation:
      'ลูกบอล 0.5 kg บินด้วย 20 m/s มีพลังงานจลน์ KE = ½×0.5×20² = 100 J',
  },
  {
    id: 'momentum',
    title: 'Momentum & Collision',
    subtitle: 'โมเมนตัมและการชน',
    formula: 'p = mv  |  Δp = FΔt',
    explanation:
      'โมเมนตัม = มวล × ความเร็ว การชนแบบยืดหยุ่นและไม่ยืดหยุ่นมีกฎการอนุรักษ์โมเมนตัม',
    realWorld:
      'รถตัน 1000 kg บินด้วย 20 m/s มีโมเมนตัม = 1000×20 = 20,000 kg·m/s ชนกำแพง → เปลี่ยนโมเมนตัมสร้างแรงกระแทก',
    calculation:
      'เด็ก 30 kg วิ่ด 4 m/s มีโมเมนตัม p = 30×4 = 120 kg·m/s',
  },
]

export const mechanicsExamples = [
  {
    name: 'Falling Object (ลูกบอลตกจากตึก)',
    type: 'Kinematics',
    specs: {
      height: '100 m',
      'time to fall': '√(2h/g) = √(200/10) = 4.47 s',
      'final velocity': 'v = gt = 10×4.47 = 44.7 m/s ≈ 161 km/h',
      'air resistance': 'ignored (real: ~50 m/s)',
    },
    aero: 'ลูกบอลตกลงมา ความเร็วเพิ่มขึ้น ความเร่ง = g = 10 m/s² (หรือ 9.81 m/s²)',
  },
  {
    name: 'Car Acceleration (รถเร่งเปิด)',
    type: 'Dynamics',
    specs: {
      'car mass': '1200 kg',
      'engine force': '6000 N',
      'acceleration': '6000/1200 = 5 m/s²',
      '0-100 km/h': '(100/3.6)/5 = 5.5 sec',
    },
    aero: 'แรงจากเครื่องยนต์ผลักรถ ความเร่ง = F/m = 6000/1200 = 5 m/s²',
  },
  {
    name: 'Pendulum (ลูกตุ้ม)',
    type: 'Simple Harmonic Motion',
    specs: {
      length: '1 m',
      'period T': '2π√(L/g) = 2π√(1/10) ≈ 1.99 s',
      frequency: '1/T ≈ 0.5 Hz',
      'max velocity': 'at lowest point (v_max = Aω)',
    },
    aero: 'ลูกตุ้มแกว่งกลับไป-มา งาน G ทำให้เปลี่ยนพลังงานจลน์ ↔ ศักย์',
  },
  {
    name: 'Basketball Shot (การยิงบาส)',
    type: 'Projectile Motion',
    specs: {
      'ball mass': '0.6 kg',
      'initial velocity': '15 m/s at 45° angle',
      'max height': '(v sin45°)²/2g ≈ 5.6 m',
      range: '(v² sin 90°)/g = (15²)/10 = 22.5 m',
    },
    aero: 'ลูกบาสบิน พลังงานจลน์ + ศักย์ อนุรักษ์ → ลูกแกว่งตามพาราโบลา',
  },
]

  export const mechanicsCalculators = [
    {
      title: "Force & Acceleration",
      description: "Calculate acceleration from force and mass (F = ma)",
      formula: "a = F / m",
      inputs: [
        { name: "force", label: "Force", unit: "N (Newtons)", defaultValue: 5000 },
        { name: "mass", label: "Mass", unit: "kg", defaultValue: 1000, min: 0.1 },
      ],
      calculate: (values: Record<string, number>) => values.force / values.mass,
      resultLabel: "Acceleration",
      resultUnit: "m/s²",
    },
    {
      title: "Kinetic Energy",
      description: "Calculate kinetic energy from mass and velocity (KE = ½mv²)",
      formula: "KE = ½ × m × v²",
      inputs: [
        { name: "mass", label: "Mass", unit: "kg", defaultValue: 0.5 },
        { name: "velocity", label: "Velocity", unit: "m/s", defaultValue: 20 },
      ],
      calculate: (values: Record<string, number>) => 0.5 * values.mass * values.velocity * values.velocity,
      resultLabel: "Kinetic Energy",
      resultUnit: "J (Joules)",
    },
    {
      title: "Momentum",
      description: "Calculate momentum from mass and velocity (p = mv)",
      formula: "p = m × v",
      inputs: [
        { name: "mass", label: "Mass", unit: "kg", defaultValue: 1000 },
        { name: "velocity", label: "Velocity", unit: "m/s", defaultValue: 20 },
      ],
      calculate: (values: Record<string, number>) => values.mass * values.velocity,
      resultLabel: "Momentum",
      resultUnit: "kg·m/s",
    },
  ]
