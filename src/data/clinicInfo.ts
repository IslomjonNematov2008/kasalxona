import { LocalizedString } from '../types';

export const CLINIC_IMAGES = {
  architectureHero: '/src/assets/images/clinic_architecture_hero_1796013564699.jpg',
  mriSuite: '/src/assets/images/mri_diagnostic_suite_1796013565470.jpg',
  doctorCardiologist: '/src/assets/images/doctor_portrait_cardiologist_1796013565133.jpg',
  doctorNeurologist: '/src/assets/images/doctor_portrait_neurologist_1796013566032.jpg',
  doctorSurgeon: '/src/assets/images/doctor_portrait_surgeon_1796013565991.jpg',
  doctorPediatrician: '/src/assets/images/doctor_portrait_pediatrician_1796013566604.jpg',
} as const;

export const CLINIC_CONTACT_PLACEHOLDER = {
  address: {
    uz: 'Toshkent sh., Demo tibbiyot xiyoboni, 108-uy (Namuna manzil)',
    ru: 'г. Ташкент, Демонстрационный медицинский проспект, 108 (Образец адреса)',
    en: '108 Demo Medical Avenue, Tashkent, Uzbekistan (Sample Placeholder Address)',
  } as LocalizedString,
  phonePrimary: '+998 (00) 000-00-01',
  phoneEmergency: '+998 (00) 000-00-99',
  email: 'demo-contact@medicare3d.example',
  workingHours: {
    monSat: '08:00 – 21:00',
    sun: '09:00 – 18:00',
    emergency: '24/7',
  },
  coordinates: {
    lat: '41.3111° N',
    lng: '69.2797° E',
  },
};

export interface DemoStatItem {
  id: string;
  value: string;
  label: LocalizedString;
  context: LocalizedString;
}

export const DEMO_CLINIC_STATS: DemoStatItem[] = [
  {
    id: 'departments',
    value: '12',
    label: {
      uz: 'Ixtisoslashgan bo‘limlar',
      ru: 'Специализированных отделений',
      en: 'Specialized Departments',
    },
    context: {
      uz: 'Namuna klinik tuzilma',
      ru: 'Демонстрационная структура',
      en: 'Sample clinical structure',
    },
  },
  {
    id: 'specialists',
    value: '45+',
    label: {
      uz: 'Tajribali shifokorlar',
      ru: 'Опытных специалистов',
      en: 'Medical Specialists',
    },
    context: {
      uz: 'Namuna ko‘rsatkich',
      ru: 'Демо-показатель',
      en: 'Demonstration metric',
    },
  },
  {
    id: 'diagnostics',
    value: '3.0T',
    label: {
      uz: 'Raqamli MRT va KT aniqligi',
      ru: 'Точность МРТ и КТ 3.0 Тесла',
      en: 'Digital 3.0T MRI & CT Precision',
    },
    context: {
      uz: 'Yuqori aniqlikdagi diagnostika',
      ru: 'Высокоточная визуализация',
      en: 'High-resolution imaging suite',
    },
  },
  {
    id: 'patients',
    value: '18 500+',
    label: {
      uz: 'Yillik maslahatlar (namuna)',
      ru: 'Консультаций в год (демо)',
      en: 'Annual Consultations (Demo)',
    },
    context: {
      uz: 'O‘zbekiston va xalqaro bemorlar',
      ru: 'Пациенты из Узбекистана и зарубежья',
      en: 'Uzbekistan & international patients',
    },
  },
];

export interface EquipmentItem {
  id: string;
  name: string;
  category: LocalizedString;
  description: LocalizedString;
  specs: string[];
  imageUrl?: string;
}

export const MODERN_EQUIPMENT: EquipmentItem[] = [
  {
    id: 'mri-3t',
    name: '3.0 Tesla Silent-Bore MRI',
    category: {
      uz: 'Magnit-rezonans tomografiya',
      ru: 'Магнитно-резонансная томография',
      en: 'Magnetic Resonance Imaging',
    },
    description: {
      uz: 'Kengaytirilgan 70 sm tunnel va shovqinni kamaytiruvchi texnologiya bemor qulayligi va aniq neyro-kardiologik tasvirlarni ta’minlaydi.',
      ru: 'Широкая апертура 70 см и технология снижения шума обеспечивают комфорт пациента и высокую детализацию нейро- и кардиоисследований.',
      en: 'Wide 70 cm bore architecture with acoustic dampening designed for patient comfort and crisp neuro-cardiac soft-tissue visualization.',
    },
    specs: ['3.0 Tesla Field', '70 cm Wide Bore', '3D Angiography'],
    imageUrl: CLINIC_IMAGES.mriSuite,
  },
  {
    id: 'ct-256',
    name: '256-Slice Low-Dose Spectral CT',
    category: {
      uz: 'Kompyuter tomografiyasi',
      ru: 'Компьютерная томография',
      en: 'Computed Tomography',
    },
    description: {
      uz: 'Nurlanish dozasini optimallashtirgan holda yurak tomirlari va ichki organlarni bir necha soniyada skanerlash imkoniyati.',
      ru: 'Быстрое сканирование коронарных сосудов и внутренних органов за считанные секунды при оптимизированной лучевой нагрузке.',
      en: 'Rapid volumetric scanning of coronary vessels and internal organs in seconds with radiation-dose optimization protocols.',
    },
    specs: ['256 Slices', '0.28s Rotation', 'Coronary Mode'],
  },
  {
    id: 'ultrasound-4d',
    name: '4D Doppler Vascular & Prenatal Ultrasound',
    category: {
      uz: 'Ultratovush diagnostikasi',
      ru: 'Ультразвуковая диагностика',
      en: 'Ultrasound Diagnostics',
    },
    description: {
      uz: 'Real vaqt rejimida uch o‘lchamli tasvirlash va rangli doplerografiya yordamida qon oqimi hamda to‘qimalarni baholash.',
      ru: 'Объёмная визуализация в реальном времени и цветное допплеровское картирование кровотока и тканей.',
      en: 'Real-time volumetric imaging paired with color Doppler flow mapping for vascular, abdominal, and prenatal assessments.',
    },
    specs: ['4D Real-Time', 'Elastography', 'Color Doppler'],
  },
  {
    id: 'laparoscopy-4k',
    name: '4K ICG Minimally Invasive Surgical Tower',
    category: {
      uz: 'Kam invaziv jarrohlik',
      ru: 'Малоинвазивная хирургия',
      en: 'Minimally Invasive Surgery',
    },
    description: {
      uz: 'Yuqori aniqlikdagi optik tizim jarrohlarga murakkab amaliyotlarni kichik kesmalar orqali aniq bajarishga yordam beradi.',
      ru: 'Оптическая система сверхвысокого разрешения помогает хирургам выполнять вмешательства через минимальные доступы.',
      en: 'Ultra-high-definition optical guidance supporting surgeons during precision minimally invasive procedures.',
    },
    specs: ['4K UHD Optics', 'Fluorescence Mode', 'Laminar Airflow OR'],
  },
];
