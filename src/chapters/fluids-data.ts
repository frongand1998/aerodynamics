export const fluidLessons = [
  {
    id: 'pressure',
    title: 'Pressure & Density',
    subtitle: 'ความดันและความหนาแน่น',
    formula: 'P = F/A  |  ρ = m/V  |  P_hydrostatic = ρgh',
    explanation:
      'ความดัน = แรง/พื้นที่ ความหนาแน่น = มวล/ปริมาตร ความดันน้ำ = ρ × g × ความลึก',
    realWorld:
      'ดำน้ำ 10 ม. ความดัน = 1000 × 10 × 10 = 100,000 Pa = 1 atm เพิ่ม (รวม 2 atm)',
    calculation:
      'น้ำ ρ = 1000 kg/m³ ความลึก 20 m: P = 1000 × 10 × 20 = 200,000 Pa = 2 atm',
  },
  {
    id: 'continuity',
    title: 'Continuity Equation',
    subtitle: 'สมการความต่อเนื่อง',
    formula: 'A₁v₁ = A₂v₂  (Conservation of mass)',
    explanation:
      'พื้นที่ × ความเร็ว = ค่าคงที่ เมื่อพื้นที่เล็กลง ความเร็วเพิ่มขึ้น',
    realWorld:
      'สาย 2 cm² ไหล 1 m/s → ที่สาย 1 cm² ไหล 2 m/s (พื้นที่ห้องแต่ก็เร็วขึ้น)',
    calculation:
      'ปล่องเปิด 0.1 m² ประมาณ 2 m/s → ปล่อง 0.05 m² ≈ 4 m/s (v ∝ 1/A)',
  },
  {
    id: 'bernoulli',
    title: "Bernoulli's Equation",
    subtitle: 'สมการของแบร์นูลลี',
    formula: 'P + ½ρv² + ρgh = constant',
    explanation:
      'ความดัน + พลังงานจลน์/ปริมาตร + พลังงานศักย์/ปริมาตร = ค่าคงที่',
    realWorld:
      'หลอด Pitot ใช้ Bernoulli เพื่อวัดความเร็วลม/น้ำ ความดัน ↔ ความเร็ว',
    calculation:
      'น้ำหลุดจากก๊อก h = 0.5 m: v = √(2gh) = √(2×10×0.5) = √10 ≈ 3.16 m/s',
  },
  {
    id: 'viscosity',
    title: 'Viscosity & Drag',
    subtitle: 'ความหนืด และแรงต้าน',
    formula: 'F_drag = 6πηrv  (Stokes)',
    explanation:
      'แรงต้าน viscous = 6π × ความหนืด × รัศมี × ความเร็ว ใช้สำหรับทรง sphere ที่เคลื่อนช้า',
    realWorld:
      'ลูกบอล steel หล่นในน้ำผึ้ง ก่อน terminal velocity: ความเร็วเพิ่ม แรงต้าน ↑ → balancing mg',
    calculation:
      'ลูก r = 1 mm, v = 0.01 m/s, η water ≈ 10⁻³ Pa·s → F = 6π × 10⁻³ × 10⁻³ × 0.01 ≈ 1.9×10⁻⁷ N',
  },
]

export const fluidExamples = [
  {
    name: 'Swimming Pool (สระน้ำ)',
    type: 'Static Fluid',
    specs: {
      depth: '2 meters',
      pressure_surface: '101,325 Pa (1 atm)',
      pressure_bottom: '101,325 + 1000×10×2 = 121,325 Pa',
      force_per_m2: '20,000 Pa × 1 m² = 20,000 N = 2 tons force',
    },
    aero: 'พื้นสระ 10m×20m ความลึก 2m → ความดัน ด้านล่าง 121 kPa',
  },
  {
    name: 'Blood Flow (การไหลของเลือด)',
    type: 'Viscous Flow',
    specs: {
      'artery diameter': '~4 mm',
      'blood velocity': '~0.4 m/s',
      'viscosity': 'μ ≈ 3.5×10⁻³ Pa·s (3.5 cP)',
      'flow rate': 'Q = A×v = π×(2mm)² × 0.4 ≈ 5 mL/s',
    },
    aero: 'เลือด Q = πr²v ไหลแบบ laminar ความหนืด 3.5 cP',
  },
  {
    name: 'Airplane Wing (ปีกเครื่องบิน)',
    type: 'Aerodynamic Lift',
    specs: {
      'airspeed': '250 m/s (cruise)',
      'pressure difference': 'Δ P ~ 2000 Pa (top vs bottom)',
      'wing area': '511 m² (Boeing 747)',
      'lift force': 'L = ½ρv²A×CL ≈ 5 million N = 500,000 tons-force',
    },
    aero: 'ปีก Bernoulli ด้านบนเร็ว → ความดันต่ำ → ยก',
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

  export const fluidsCalculators = [
    {
      title: "Pressure from Depth (P = ρgh)",
      description: "Calculate pressure at depth in a fluid",
      formula: "P = ρ × g × h",
      inputs: [
        { name: "density", label: "Fluid Density", unit: "kg/m³", defaultValue: 1000 },
        { name: "depth", label: "Depth", unit: "m", defaultValue: 10 },
      ],
      calculate: (values: Record<string, number>) => values.density * 10 * values.depth,
      resultLabel: "Pressure",
      resultUnit: "Pa (Pascals)",
    },
    {
      title: "Continuity Equation (A₁v₁ = A₂v₂)",
      description: "Calculate velocity change in pipe with different areas",
      formula: "A₁ × v₁ = A₂ × v₂",
      inputs: [
        { name: "area1", label: "Cross-section Area 1", unit: "m²", defaultValue: 0.01 },
        { name: "velocity1", label: "Velocity 1", unit: "m/s", defaultValue: 2 },
        { name: "area2", label: "Cross-section Area 2", unit: "m²", defaultValue: 0.005 },
      ],
      calculate: (values: Record<string, number>) => (values.area1 * values.velocity1) / values.area2,
      resultLabel: "Velocity 2",
      resultUnit: "m/s",
    },
    {
      title: "Buoyant Force (F = ρgV)",
      description: "Calculate buoyant force from fluid density and volume",
      formula: "F = ρ × g × V",
      inputs: [
        { name: "density", label: "Fluid Density", unit: "kg/m³", defaultValue: 1000 },
        { name: "volume", label: "Volume Displaced", unit: "m³", defaultValue: 0.1 },
      ],
      calculate: (values: Record<string, number>) => values.density * 10 * values.volume,
      resultLabel: "Buoyant Force",
      resultUnit: "N (Newtons)",
    },
  ]
