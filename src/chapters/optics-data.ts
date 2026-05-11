export const opticsLessons = [
  {
    id: 'ray-optics',
    title: 'Ray Optics',
    subtitle: 'ทัศนศาสตร์เชิงเรขาคณิต',
    formula: 'n₁sin(θ₁) = n₂sin(θ₂) (Snell\'s Law)',
    explanation:
      'แสงเคลื่อนที่เป็นเส้นตรง (ray) เมื่อสะท้อนหรือหักเห ตามกฎของ Snell การเปลี่ยนของบ่อลเปลี่ยนตามความหนาแน่นของตัวกลาง (refractive index)',
    realWorld:
      'ปลาในน้ำดูเหมือนจะมีตำแหน่งสูงกว่าความเป็นจริง เพราะแสงหักเหเมื่อผ่านผิวน้ำ',
    calculation:
      'เมื่อแสงจากอากาศ (n=1) ผ่านไปน้ำ (n=1.33) ที่มุม 45° → θ₂ = arcsin(sin45°/1.33) = 32°',
  },
  {
    id: 'lenses-mirrors',
    title: 'Lenses & Mirrors',
    subtitle: 'เลนส์และกระจก',
    formula: '1/f = 1/u + 1/v  (Lens Equation)',
    explanation:
      'เลนส์นูน (convex) รวมแสง เลนส์เว้า (concave) กระจายแสง ระยะโฟกัส f ขึ้นอยู่กับรัศมีความโค้ง และวัสดุของเลนส์',
    realWorld:
      'แว่นตาใช้เลนส์เพื่อปรับเส้นแสงให้มาตรฐาน ตาปกติโฟกัส ~25 cm ตาสั้น < 25 cm ตาไกล > 25 cm',
    calculation:
      'เลนส์ focal length 50 mm วัตถุห่าง 100 mm → 1/50 = 1/100 + 1/v → v = 100 mm (real image, same size)',
  },
  {
    id: 'refraction',
    title: 'Refraction & Dispersion',
    subtitle: 'การหักเหและการแยกแสง',
    formula: 'n = c/v  (Refractive Index)',
    explanation:
      'Refraction เป็นการเปลี่ยนทิศของแสงเมื่อผ่านตัวกลางต่าง ๆ Dispersion คือการแยกแสงออกเป็นสีต่าง ๆ ตามความยาวคลื่น',
    realWorld:
      'รุ้งเกิดจากการแยกแสงแดด ผ่านสภาพน้ำฝน ความหนา refractive ต่างกันสำหรับแสงต่างสี',
    calculation:
      'กระจกมี n ≈ 1.5 ความเร็วแสง v = 3×10⁸/1.5 = 2×10⁸ m/s (ช้ากว่าในอากาศ 1.5 เท่า)',
  },
  {
    id: 'diffraction',
    title: 'Diffraction & Interference',
    subtitle: 'การเลี้ยวเบนและการรบกวน',
    formula: 'dsinθ = nλ  (Diffraction Grating)',
    explanation:
      'Diffraction เป็นการโค้งงอของแสงเมื่อผ่านสิ่งกีดขวาง Interference คือการรวมกันของคลื่นแสง สร้างแถบสว่างและมืด',
    realWorld:
      'สีรุ้งบนฟิล์ม plastic แบบบางๆ เกิดจาก interference ของแสง บนฟิล์ม',
    calculation:
      'Double slit: dsinθ = mλ bright fringes ที่มุมต่าง ๆ แถบสว่าง = การเสริม คลื่น phase ตรงกัน',
  },
]

export const opticsExamples = [
  {
    name: 'Human Eye (ตาคน)',
    type: 'Natural Optics',
    specs: {
      'focal length': '~17 mm',
      'parts': 'cornea, lens, retina (sensor)',
      'color vision': 'RGB cones: 700nm, 546nm, 420nm',
      'accommodation': 'focus 25 cm to infinity (ciliary muscles adjust lens)',
    },
    aero: 'ตา ≈ camera: cornea+lens=17mm, retina=sensor, วัตถุ 25cm→∞ focus ด้วย ciliary muscles',
  },
  {
    name: 'Eyeglasses (แว่นตา)',
    type: 'Corrective Optics',
    specs: {
      'near-sightedness': 'myopia: use concave lens (diverging) -1 to -10D',
      'far-sightedness': 'hyperopia: use convex lens (converging) +1 to +3.5D',
      'power': 'P = 1/f (diopters), P=-2 → f=-0.5m',
      'focal adjustment': 'ray focus ที่ retina (17mm from lens)',
    },
    aero: 'คนสายตาสั้น (-2D): focal length f=-0.5m concave lens diverges ray ที่ ∞ เหนือศีรษะ',
  },
  {
    name: 'Telescope (กล้องดูดาว)',
    type: 'Astronomical Optics',
    specs: {
      'objective lens': 'large f, f₁ = 1000mm (light gatherer)',
      'eyepiece': 'small f, f₂ = 10mm (magnifier)',
      'magnification': 'M = f₁/f₂ = 100× zoom',
      'light gathering': 'proportional to (objective diameter)²',
    },
    aero: 'กล้องดูดาว 100× magnification = objective focal length / eyepiece focal length = 1000/10',
  },
  {
    name: 'Camera (กล้องถ่ายรูป)',
    type: 'Photographic Optics',
    specs: {
      'focal length': '35mm (normal), 50mm, 85mm (telephoto)',
      'f-number': 'f/2.8, f/4, f/5.6 (aperture controls light)',
      'sensor': 'CCD/CMOS ~24mm × 36mm (full-frame)',
      'depth of field': 'shallow (large aperture) ↔ deep (small aperture)',
    },
    aero: 'กล้องถ่ายรูป เลนส์ 50mm f/1.8 ระยะโฟกัส ≈ 0.3m - ∞ ปรับ aperture = ปรับแสง',
  },
]

export const opticsCalculators = [
  {
    title: "Lens Formula (1/f = 1/u + 1/v)",
    description: "Calculate focal length, object distance, or image distance",
    formula: "1/f = 1/u + 1/v",
    inputs: [
      { name: "objectDistance", label: "Object Distance (u)", unit: "m", defaultValue: 0.5 },
      { name: "imageDistance", label: "Image Distance (v)", unit: "m", defaultValue: 0.2 },
    ],
    calculate: (values: Record<string, number>) => {
      const focalLength = (values.objectDistance * values.imageDistance) / (values.objectDistance + values.imageDistance);
      return Math.abs(focalLength);
    },
    resultLabel: "Focal Length",
    resultUnit: "m (meters)",
  },
  {
    title: "Magnification (m = -v/u)",
    description: "Calculate magnification of a lens",
    formula: "m = -v / u",
    inputs: [
      { name: "imageDistance", label: "Image Distance (v)", unit: "m", defaultValue: -0.2 },
      { name: "objectDistance", label: "Object Distance (u)", unit: "m", defaultValue: 0.5 },
    ],
    calculate: (values: Record<string, number>) => Math.abs(values.imageDistance / values.objectDistance),
    resultLabel: "Magnification",
    resultUnit: "× (times)",
  },
  {
    title: "Refractive Index (n = c/v)",
    description: "Calculate refractive index from light speed in medium",
    formula: "n = c / v",
    inputs: [
      { name: "mediumSpeed", label: "Light Speed in Medium", unit: "m/s", defaultValue: 200000000 },
    ],
    calculate: (values: Record<string, number>) => 299792458 / values.mediumSpeed,
    resultLabel: "Refractive Index",
    resultUnit: "(dimensionless)",
  },
]
