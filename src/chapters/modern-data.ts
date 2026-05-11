export const modernLessons = [
  {
    id: 'relativity',
    title: 'Special Relativity',
    subtitle: 'ทฤษฎีสัมพัทธภาพพิเศษ',
    formula: 'E = mc²  |  t = t₀/√(1-v²/c²)  |  L = L₀√(1-v²/c²)',
    explanation:
      'ความเร็วแสง = ค่าคงที่สำหรับทุกสิ่ง พลังงาน = มวล × c² มวลและพลังงานสมมูล',
    realWorld:
      'ดวงอาทิตย์เผา 600 ล้านตัน H ทุกวินาที → พลังงาน E = mc² ≈ 10²⁶ J/วินาที',
    calculation:
      '1 kg มวล → E = 1 × (3×10⁸)² = 9×10¹⁶ J = พลังงาน 21,500 tons TNT!',
  },
  {
    id: 'quantum',
    title: 'Quantum Mechanics',
    subtitle: 'กลศาสตร์ควอนตัม',
    formula: 'E = hf  |  ΔxΔp ≥ h/(4π)  (Uncertainty)',
    explanation:
      'พลังงาน = ค่าคงที่พลังค์ × ความถี่ อนุภาคมีพฤติกรรมเหมือนคลื่น (wave-particle duality)',
    realWorld:
      'ประจุอิเล็กตรอน ≈ 6.63×10⁻³⁴ J·s ที่ UV light 4×10¹⁵ Hz: E = 6.63×10⁻³⁴ × 4×10¹⁵ = 2.65 eV',
    calculation:
      'อิเล็กตรอนใน hydrogen n=2: E = -13.6/4 = -3.4 eV ตกมา n=1 ปลดปล่อย 10.2 eV = 122 nm UV',
  },
  {
    id: 'atomic-structure',
    title: 'Atomic Structure',
    subtitle: 'โครงสร้างของอะตอม',
    formula: 'r_n = n² a₀  (Bohr)',
    explanation:
      'อิเล็กตรอนอยู่ orbital ไม่อยู่ path ตัวเลขควอนตัม n = 1,2,3,... r ∝ n²',
    realWorld:
      'hydrogen n=1 r ≈ 0.53 Å, n=2 r ≈ 2.1 Å ห่างกัน 4 เท่า เพราะ 2²/1² = 4',
    calculation:
      'Bohr radius a₀ = 0.53 Å n=3 → r₃ = 9 × 0.53 = 4.77 Å ≈ 0.5 nm',
  },
  {
    id: 'nuclear-physics',
    title: 'Nuclear Physics',
    subtitle: 'ฟิสิกส์นิวเคลียร์',
    formula: 'E = Δmc²  (Mass defect)',
    explanation:
      'ปฏิกิริยา nuclear fission/fusion ปลดปล่อยพลังงานมหาศาล แม่นิวเคลียส = protons + neutrons',
    realWorld:
      'Uranium-235 fission + neutron → split + 2-3 neutrons + 200 MeV = ลูกบอม',
    calculation:
      'U-235 mass = 235.04 u, products ≈ 234.8 u → Δm = 0.24 u → E = 0.24 × 930 MeV ≈ 224 MeV',
  },
]

export const modernExamples = [
  {
    name: 'Sun (ดวงอาทิตย์)',
    type: 'Stellar Fusion',
    specs: {
      'mass loss': '600 million tons/sec',
      'energy': '4×10²⁶ W = 386 billion billion MW',
      'lifetime': '~10 billion years',
      'fuel': '600 tons H → He ทุกวินาที',
    },
    aero: 'ดวงอาทิตย์ E = mc² จาก H fusion → He ปลดปล่อย 0.7% ของมวล = พลังงาน 10 billion MW',
  },
  {
    name: 'Radioactive Decay (การสลายกัมมันต์)',
    type: 'Nuclear Decay',
    specs: {
      'Uranium-238': 'half-life = 4.5 billion years',
      'Carbon-14': 'half-life = 5,730 years (dating)',
      'decay rate': 'N(t) = N₀ × (1/2)^(t/half-life)',
      application: 'ใช้หาอายุโครงกระดูก fossil',
    },
    aero: 'C-14 decay ช้า-ยาวนาน ใช้หาอายุโครงกระดูก ≤ 50,000 ปี',
  },
  {
    name: 'LED Light (หลอด LED)',
    type: 'Quantum Emission',
    specs: {
      'energy gap': 'red LED ≈ 1.8 eV, blue LED ≈ 3 eV',
      'wavelength': 'red ≈ 650 nm (hf = 1.8 eV), blue ≈ 400 nm (3 eV)',
      efficiency: '20-40% → light (vs 5% incandescent)',
      'current': 'typically 20 mA at 2-3V',
    },
    aero: 'LED energy gap E = hf → wavelength λ = hc/E red LED 1.8 eV → 650nm',
  },
  {
    name: 'Nuclear Reactor (โรงไฟฟ้านิวเคลียร์)',
    type: 'Controlled Fission',
    specs: {
      'power output': 'typically 1000 MWe',
      'fuel': 'enriched Uranium-235 (3-5%)',
      'efficiency': '~33% (heat → electricity)',
      'reaction': 'U-235 + neutron → fission → 200 MeV × billion reactions',
    },
    aero: 'นิวเคลียร์ 1000 MW electricity ต้องพลังงาน 3000 MW thermal ฉ Δm = E/c²',
  },
]
  export const modernCalculators = [
    {
      title: "Mass-Energy Equivalence (E = mc²)",
      description: "Calculate energy from mass using Einstein's formula",
      formula: "E = m × c²",
      inputs: [
        { name: "mass", label: "Mass", unit: "kg", defaultValue: 1 },
      ],
      calculate: (values: Record<string, number>) => values.mass * 299792458 * 299792458,
      resultLabel: "Energy",
      resultUnit: "J (Joules)",
    },
    {
      title: "Radioactive Decay (N = N₀e^(-λt))",
      description: "Calculate remaining nuclei after decay",
      formula: "N = N₀ × e^(-λt)",
      inputs: [
        { name: "initialNuclei", label: "Initial Nuclei", unit: "count", defaultValue: 1000 },
        { name: "halfLife", label: "Half-life", unit: "years", defaultValue: 5730 },
        { name: "time", label: "Time Elapsed", unit: "years", defaultValue: 5730 },
      ],
      calculate: (values: Record<string, number>) => {
        const decayConstant = 0.693147 / values.halfLife;
        return values.initialNuclei * Math.exp(-decayConstant * values.time);
      },
      resultLabel: "Remaining Nuclei",
      resultUnit: "count",
    },
    {
      title: "Photon Energy (E = hf)",
      description: "Calculate photon energy from frequency",
      formula: "E = h × f",
      inputs: [
        { name: "frequency", label: "Frequency", unit: "Hz", defaultValue: 5e14 },
      ],
      calculate: (values: Record<string, number>) => 6.62607015e-34 * values.frequency,
      resultLabel: "Photon Energy",
      resultUnit: "J (Joules)",
    },
  ]
