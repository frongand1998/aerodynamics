export const wavesLessons = [
  {
    id: 'wave-motion',
    title: 'Wave Motion',
    subtitle: 'การเคลื่อนที่ของคลื่น',
    formula: 'v = f × λ  |  T = 1/f',
    explanation:
      'ความเร็วคลื่น = ความถี่ × ความยาวคลื่น คาบ = 1/ความถี่ (f in Hz, v in m/s, λ in m)',
    realWorld:
      'คลื่นทะเล ความยาว 2 m บินด้วย 3 m/s ความถี่ = 3/2 = 1.5 Hz (คลื่น 1.5 ลูกต่อวินาที)',
    calculation:
      'เสียง ความเร็ว 343 m/s ความถี่ 440 Hz (โน้ต A) ความยาวคลื่น λ = 343/440 ≈ 0.78 m',
  },
  {
    id: 'doppler-effect',
    title: 'Doppler Effect',
    subtitle: 'เอฟเฟกต์ดอปเปลอร์',
    formula: "f' = f(v + v_observer)/(v - v_source)",
    explanation:
      'ความถี่ที่ได้ยินเปลี่ยน ถ้าแหล่งเสียงเข้าหา → ความถี่เพิ่มขึ้น (เสียงสูง) ถ้าไกลออก → ความถี่ลดลง (เสียงต่ำ)',
    realWorld:
      'รถสไรน์ เข้าหา คุณได้ยินเสียงสูง เมื่อผ่านไป ได้ยินเสียงต่ำ เหตุ = Doppler effect',
    calculation:
      'รถ 25 m/s เข้าหา, เสียง f = 400 Hz v_sound = 343 m/s → f\' = 400×343/(343-25) ≈ 431 Hz (สูงขึ้น)',
  },
  {
    id: 'interference',
    title: 'Wave Interference',
    subtitle: 'การรบกวนของคลื่น',
    formula: 'Δφ = 2πΔd/λ  (Phase difference)',
    explanation:
      'คลื่น 2 ลูกซ้อนกัน ถ้า in-phase → constructive interference (เสริม) ถ้า 180° out-of-phase → destructive (หักล้าง)',
    realWorld:
      'ลำโพง 2 ตัว เสียงเดียวกัน: หากวาง "in-phase" เสียงดัง หากห่าง ½λ = "out-of-phase" เสียงเบา',
    calculation:
      'λ = 0.5 m, ระยะทาง = 0.25 m = λ/2 → 180° phase difference → หักล้างกัน (destructive)',
  },
  {
    id: 'resonance',
    title: 'Resonance',
    subtitle: 'สภาวะ resonance',
    formula: 'f_resonance = v/(2L)  (Open tube)  |  f = v/(4L)  (Closed)',
    explanation:
      'เมื่อแหล่งแรง frequency = frequency ธรรมชาติ → ระบบสั่นมาก ได้พลังงานมาก',
    realWorld:
      'ร้องเพลง ความถี่ตรง → กระจกแตก, พระ/เปียโน "C note" ทำให้เชือก C สั่นเอง',
    calculation:
      'หลอด L = 0.5 m ปลายเปิด v = 343 m/s → f_resonance = 343/(2×0.5) = 343 Hz',
  },
]

export const wavesExamples = [
  {
    name: 'Musical Note (โน้ตดนตรี)',
    type: 'Sound Resonance',
    specs: {
      frequency: 'A4 = 440 Hz, C4 = 262 Hz',
      wavelength: 'A4: 343/440 ≈ 0.78 m',
      speed: 'v = 343 m/s ที่ 20°C',
      octave: 'double frequency = 1 octave higher',
    },
    aero: 'เปียโนยิง "A4" → แรงสั่น 440 Hz → ลมเสียง 0.78 m → ได้ยิน "ดร"',
  },
  {
    name: 'Radio Wave (คลื่นวิทยุ)',
    type: 'Electromagnetic',
    specs: {
      frequency: 'FM = 88-108 MHz',
      wavelength: 'λ = 3×10⁸ / 100×10⁶ ≈ 3 m',
      speed: 'c = 3×10⁸ m/s',
      'antenna length': '≈ λ/4 ≈ 0.75 m',
    },
    aero: 'วิทยุ FM 100 MHz ความยาวคลื่น ≈ 3 m สายอากาศ ≈ 0.75 m (quarter-wave)',
  },
  {
    name: 'Ocean Wave (คลื่นมหาสมุทร)',
    type: 'Mechanical Wave',
    specs: {
      'wave period': 'T ≈ 10-20 sec',
      'wavelength': 'λ ≈ 100-300 m',
      'wave speed': 'v = √(gλ/2π) ≈ 10-15 m/s',
      height: 'สูง 0.5-10 m (storm: ได้ถึง 25+ m)',
    },
    aero: 'คลื่นทะเล T=12 sec → f = 1/12 Hz ไกล λ ≈ 220 m → v ≈ 18 m/s',
  },
  {
    name: 'Ultrasound (อัลตราซาวน์)',
    type: 'High Frequency Sound',
    specs: {
      frequency: '20 kHz - 10 MHz',
      'human hearing': 'ได้ยิน 20 Hz - 20 kHz เท่านั้น',
      medical: 'ใช้ ultrasound 2-5 MHz เห็นทารกในครรภ์',
      sonar: 'ปลาวาฬใช้ echolocation ที่ 20-200 kHz',
    },
    aero: 'อัลตราซาวน์ 40 kHz ความยาวคลื่น λ = 343/40000 ≈ 8.6 mm',
  },
  ]

  export const wavesCalculators = [
    {
      title: "Wave Speed (v = f × λ)",
      description: "Calculate wave speed from frequency and wavelength",
      formula: "v = f × λ",
      inputs: [
        { name: "frequency", label: "Frequency", unit: "Hz", defaultValue: 440 },
        { name: "wavelength", label: "Wavelength", unit: "m", defaultValue: 0.78 },
      ],
      calculate: (values: Record<string, number>) => values.frequency * values.wavelength,
      resultLabel: "Wave Speed",
      resultUnit: "m/s",
    },
    {
      title: "Doppler Effect",
      description: "Calculate observed frequency due to motion (simplified)",
      formula: "f' = f × (v ± v_observer) / (v ∓ v_source)",
      inputs: [
        { name: "frequency", label: "Original Frequency", unit: "Hz", defaultValue: 500 },
        { name: "soundSpeed", label: "Sound Speed", unit: "m/s", defaultValue: 343 },
        { name: "sourceVelocity", label: "Source Velocity", unit: "m/s", defaultValue: 20 },
      ],
      calculate: (values: Record<string, number>) => values.frequency * values.soundSpeed / (values.soundSpeed - values.sourceVelocity),
      resultLabel: "Observed Frequency",
      resultUnit: "Hz",
    },
    {
      title: "Period & Frequency",
      description: "Convert between frequency and period (T = 1/f)",
      formula: "T = 1 / f",
      inputs: [
        { name: "frequency", label: "Frequency", unit: "Hz", defaultValue: 50 },
      ],
      calculate: (values: Record<string, number>) => 1 / values.frequency,
      resultLabel: "Period",
      resultUnit: "s (seconds)",
    },
]
