export type ChapterId = 'mechanics' | 'thermodynamics' | 'waves' | 'electricity' | 'optics' | 'modern' | 'fluids' | 'aerodynamics'

export interface Chapter {
  id: ChapterId
  title: string
  titleTh: string
  emoji: string
  color: string
  description: string
  descriptionTh: string
  topics: string[]
}

export const CHAPTERS: Record<ChapterId, Chapter> = {
  mechanics: {
    id: 'mechanics',
    title: 'Mechanics',
    titleTh: 'กลศาสตร์',
    emoji: '⚙️',
    color: '#46c9ff',
    description: 'Motion, Force, Energy, and Work',
    descriptionTh: 'การเคลื่อนที่ แรง พลังงาน และงาน',
    topics: ['Newton\'s Laws', 'Kinematics', 'Work & Energy', 'Momentum']
  },
  thermodynamics: {
    id: 'thermodynamics',
    title: 'Thermodynamics',
    titleTh: 'อุณหพลศาสตร์',
    emoji: '🔥',
    color: '#ff8c42',
    description: 'Heat, Temperature, and Energy Transfer',
    descriptionTh: 'ความร้อน อุณหภูมิ และการถ่ายเทพลังงาน',
    topics: ['Heat Transfer', 'Laws of Thermodynamics', 'Entropy', 'States of Matter']
  },
  waves: {
    id: 'waves',
    title: 'Waves & Sound',
    titleTh: 'คลื่นและเสียง',
    emoji: '🌊',
    color: '#a78bfa',
    description: 'Oscillations, Waves, and Acoustics',
    descriptionTh: 'การแกว่ง คลื่น และเสียง',
    topics: ['Wave Motion', 'Interference', 'Doppler Effect', 'Resonance']
  },
  electricity: {
    id: 'electricity',
    title: 'Electricity & Magnetism',
    titleTh: 'ไฟฟ้าและแม่เหล็ก',
    emoji: '⚡',
    color: '#fbbf24',
    description: 'Charges, Fields, Circuits, and Magnetism',
    descriptionTh: 'ประจุ สนาม วงจร และแม่เหล็ก',
    topics: ['Coulomb\'s Law', 'Electric Circuits', 'Magnetic Fields', 'Induction']
  },
  optics: {
    id: 'optics',
    title: 'Optics',
    titleTh: 'ทัศนศาสตร์',
    emoji: '💡',
    color: '#34d399',
    description: 'Light, Reflection, Refraction, and Lenses',
    descriptionTh: 'แสง การสะท้อน การหักเห และเลนส์',
    topics: ['Ray Optics', 'Lenses & Mirrors', 'Refraction', 'Interference']
  },
  modern: {
    id: 'modern',
    title: 'Modern Physics',
    titleTh: 'ฟิสิกส์สมัยใหม่',
    emoji: '🌌',
    color: '#ec4899',
    description: 'Relativity, Quantum, Atoms, and Nuclei',
    descriptionTh: 'ทฤษฎีสัมพัทธภาพ กลศาสตร์ควอนตัม อะตอม และนิวเคลียส',
    topics: ['Special Relativity', 'Quantum Mechanics', 'Atomic Structure', 'Nuclear Physics']
  },
  fluids: {
    id: 'fluids',
    title: 'Fluid Dynamics',
    titleTh: 'พลศาสตร์ของไหล',
    emoji: '💧',
    color: '#0ea5e9',
    description: 'Pressure, Density, Flow, and Buoyancy',
    descriptionTh: 'ความดัน ความหนาแน่น การไหล และแรงลอยตัว',
    topics: ['Pressure', 'Continuity Equation', 'Bernoulli\'s Equation', 'Viscosity']
  },
  aerodynamics: {
    id: 'aerodynamics',
    title: 'Aerodynamics',
    titleTh: 'แอโรไดนามิกส์',
    emoji: '✈️',
    color: '#06b6d4',
    description: 'Airflow, Lift, Drag, and Flight',
    descriptionTh: 'การไหลของอากาศ แรงยก แรงต้าน และการบิน',
    topics: ['Bernoulli\'s Principle', 'Lift & Drag', 'Magnus Effect', 'Flight Dynamics']
  }
}
