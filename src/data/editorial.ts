import { FaqItem, MedicalArticle, Testimonial } from '../types';

// Note: Demonstration testimonials & articles for prototype showcase.
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    patientName: 'Dilshod M.',
    city: 'Tashkent',
    departmentSlug: 'cardiology',
    dateLabel: 'Demo Review · 2026',
    quote: {
      uz: 'Onlayn qabulga yozilish juda qulay bo‘ldi. Kardiologiya bo‘limida EKG va exokardiografiya natijalarini shu kunning o‘zida batafsil tushuntirib berishdi.',
      ru: 'Запись онлайн заняла пару минут. В отделении кардиологии в тот же день сделали ЭКГ и ЭхоКГ и подробно объяснили все показатели.',
      en: 'Booking online took two minutes. In Cardiology, both the ECG and echocardiography were completed on the same visit with clear explanations.',
    },
  },
  {
    id: 'test-2',
    patientName: 'Svetlana K.',
    city: 'Samarkand',
    departmentSlug: 'diagnostics',
    dateLabel: 'Demo Review · 2026',
    quote: {
      uz: '3.0 Tesla MRT xonasi shovqinsiz va keng ekan, klaustrofobiya hissi bo‘lmadi. Xizmat madaniyati juda yuqori.',
      ru: 'Аппарат МРТ 3.0 Тесла удивил широким тоннелем и тихой работой — прошло совершенно спокойно и комфортно.',
      en: 'The wide-bore 3.0T MRI was remarkably quiet and comfortable, and the radiology team walked me through the timing clearly.',
    },
  },
  {
    id: 'test-3',
    patientName: 'Akmal & Zarina B.',
    city: 'Tashkent',
    departmentSlug: 'pediatrics',
    dateLabel: 'Demo Review · 2026',
    quote: {
      uz: 'Pediatriya bo‘limida bolamiz umuman qo‘rqmadi. Shifokor har bir savolimizga shoshilmasdan, uch tilda ham tushunarli javob berdi.',
      ru: 'В отделении педиатрии ребёнок чувствовал себя спокойно. Врач уделила достаточно времени и ответила на все вопросы.',
      en: 'Our child felt completely at ease in Pediatrics. The specialist took time to answer every question calmly and thoroughly.',
    },
  },
  {
    id: 'test-4',
    patientName: 'Daniel H.',
    city: 'International Patient',
    departmentSlug: 'general-surgery',
    dateLabel: 'Demo Review · 2026',
    quote: {
      uz: 'Ingliz tilida erkin muloqot va aniq vaqt jadvali xalqaro bemorlar uchun katta qulaylik yaratadi.',
      ru: 'Свободное общение на английском языке и чёткое соблюдение расписания очень удобны для иностранных пациентов.',
      en: 'Seamless English communication and punctual scheduling made the entire surgical consultation effortless as an international visitor.',
    },
  },
];

export const MEDICAL_ARTICLES: MedicalArticle[] = [
  {
    id: 'art-1',
    slug: 'annual-cardiac-screening-guide',
    departmentSlug: 'cardiology',
    readMinutes: 4,
    publishedAt: '2026-10-14',
    authorDoctorId: 'doc-1',
    title: {
      uz: 'Yillik yurak skriningi: EKG va Exokardiografiya qachon kerak?',
      ru: 'Ежегодный чекап сердца: когда нужны ЭКГ и эхокардиография?',
      en: 'Annual Cardiac Screening: When Are ECG and Echocardiography Recommended?',
    },
    excerpt: {
      uz: 'Profilaktik kardiologik tekshiruvlar nima uchun muhim va asosiy ko‘rsatkichlar nimani anglatishi haqida qisqacha qo‘llanma.',
      ru: 'Краткое руководство о значении профилактических кардиологических осмотров и базовых методах диагностики.',
      en: 'A practical overview of preventive heart evaluations, baseline ECG recordings, and what echocardiography measures.',
    },
    content: {
      uz: 'Muntazam yurak skriningi 35 yoshdan oshgan insonlar hamda faol sport bilan shug‘ullanuvchilar uchun muhim profilaktik qadamdir. 12-kanalli EKG yurakning elektr ritmini baholasa, exokardiografiya yurak klapanlari va devorlarining harakatini ultratovush orqali ko‘rsatadi.',
      ru: 'Регулярный кардиологический скрининг важен для людей старше 35 лет и тех, кто активно занимается спортом. ЭКГ оценивает электрический ритм сердца, а эхокардиография позволяет визуализировать клапаны и сократимость миокарда.',
      en: 'Routine cardiovascular screening helps identify risk factors early—especially for adults over 35 or individuals starting high-intensity exercise. While a 12-lead ECG records electrical rhythm, echocardiography visualizes valve function and chamber structure.',
    },
  },
  {
    id: 'art-2',
    slug: 'understanding-3t-mri-imaging',
    departmentSlug: 'diagnostics',
    readMinutes: 5,
    publishedAt: '2026-10-28',
    authorDoctorId: 'doc-10',
    title: {
      uz: '3.0 Tesla MRT va 1.5T o‘rtasidagi farq nimada?',
      ru: 'В чём разница между МРТ 3.0 Тесла и стандартным томографом 1.5Т?',
      en: 'Understanding 3.0 Tesla MRI: Resolution, Comfort, and Preparation',
    },
    excerpt: {
      uz: 'Yuqori maydonli magnit-rezonans tomografiyaning nevrologiya va ortopediyadagi afzalliklari hamda tayyorgarlik qoidalari.',
      ru: 'Преимущества высокопольной МРТ в неврологии и ортопедии, а также правила подготовки к процедуре.',
      en: 'How 3.0T magnetic field strength improves soft-tissue clarity for brain and joint diagnostics, plus what to expect.',
    },
    content: {
      uz: '3.0 Tesla MRT apparati ikki barobar kuchli magnit maydoni tufayli mayda asab tolalari, qon tomirlar va bo‘g‘im tog‘aylarini yanada aniqroq ko‘rish imkonini beradi. Keng 70 sm tunnel esa bemorlar uchun qulaylik yaratadi.',
      ru: 'Томограф 3.0 Тесла обеспечивает более высокое соотношение сигнал/шум, что особенно важно при исследовании головного мозга, позвоночника и мелких структур суставов.',
      en: 'A 3.0 Tesla scanner provides higher signal-to-noise clarity, supporting detailed imaging of delicate neural pathways, spinal discs, and articular cartilage while reducing overall scan duration.',
    },
  },
  {
    id: 'art-3',
    slug: 'preparing-for-preventive-checkup',
    departmentSlug: 'endocrinology',
    readMinutes: 3,
    publishedAt: '2026-11-09',
    authorDoctorId: 'doc-12',
    title: {
      uz: 'Kompleks Check-Up tekshiruviga qanday tayyorgarlik ko‘rish kerak?',
      ru: 'Как правильно подготовиться к комплексному Check-Up обследованию?',
      en: 'How to Prepare for a Full Preventive Health Checkup',
    },
    excerpt: {
      uz: 'Laboratoriya tahlillari va ultratovush natijalari aniq chiqishi uchun tashrifdan bir kun oldingi oddiy qoidalar.',
      ru: 'Простые рекомендации накануне визита для получения максимально точных результатов анализов и УЗИ.',
      en: 'Simple steps before your appointment day to ensure accurate blood chemistry and ultrasound measurements.',
    },
    content: {
      uz: 'Check-Up dan bir kun oldin yog‘li ovqatlar va kofeinni cheklash, tekshiruv tongida esa 8–10 soat och qoringa faqat toza suv ichib kelish tavsiya etiladi. Avvalgi tibbiy xulosalarni olib kelish shifokorga dinamikani solishtirishga yordam beradi.',
      ru: 'За сутки до Check-Up рекомендуется избегать тяжёлой пищи и алкоголя, а утром прийти натощак. Возьмите с собой прошлые выписки, чтобы врач оценил показатели в динамике.',
      en: 'Avoid heavy meals and excess caffeine the evening prior, arrive fasting 8–10 hours with plain water only, and bring prior test summaries so your physician can compare trends over time.',
    },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: {
      uz: 'Onlayn qabulga yozilish haqiqiy klinik bron hisoblanadimi?',
      ru: 'Является ли онлайн-запись на этом сайте реальной бронью клиники?',
      en: 'Are online bookings on this platform live clinical confirmations?',
    },
    answer: {
      uz: 'Ushbu veb-platforma frontend namoyish prototipi bo‘lib, barcha band qilishlar faqat sizning brauzeringizdagi localStorage xotirasida saqlanadi. Haqiqiy tibbiy qabul uchun klinika registraturasiga murojaat qilinadi.',
      ru: 'Данный сайт является фронтенд-прототипом: все заявки сохраняются локально в вашем браузере (localStorage) и служат для демонстрации интерфейса, а не реальной записью в клинику.',
      en: 'This application is a frontend demonstration prototype. Submitted bookings are stored locally in your browser via localStorage to showcase the workflow and do not schedule an actual clinic visit.',
    },
  },
  {
    id: 'faq-2',
    question: {
      uz: 'Klinikada qaysi tillarda xizmat ko‘rsatiladi?',
      ru: 'На каких языках ведётся приём в клинике?',
      en: 'Which languages are supported for consultations?',
    },
    answer: {
      uz: 'Sayt va klinika mutaxassislari o‘zbek, rus va ingliz tillarida muloqot qilish imkoniyatini qo‘llab-quvvatlaydi. Tilni yuqori menyudan istalgan vaqtda almashtirishingiz mumkin.',
      ru: 'Интерфейс и специалисты ориентированы на обслуживание на узбекском, русском и английском языках. Переключить язык можно в верхней панели навигации.',
      en: 'Both our multilingual platform and specialist teams support Uzbek, Russian, and English. You can switch languages anytime from the top header.',
    },
  },
  {
    id: 'faq-3',
    question: {
      uz: '3.0T MRT va laboratoriya natijalari qancha vaqtda tayyor bo‘ladi?',
      ru: 'Как быстро готовы результаты МРТ 3.0Т и лабораторных анализов?',
      en: 'How quickly are 3.0T MRI and lab results prepared?',
    },
    answer: {
      uz: 'Namuna jadvalga ko‘ra, umumiy qon tahlillari bir necha soat ichida, MRT va KT radiologik xulosalari esa odatda o‘sha kunning o‘zida tayyorlanadi.',
      ru: 'Согласно демонстрационному регламенту, базовые анализы крови выполняются в течение нескольких часов, а заключения МРТ и КТ — обычно в день обращения.',
      en: 'Under our demonstration workflow, routine blood panels are completed within hours, while 3.0T MRI and CT radiology reports are typically prepared the same day.',
    },
  },
  {
    id: 'faq-4',
    question: {
      uz: 'Shoshilinch yordam va dam olish kunlari ish tartibi qanday?',
      ru: 'Работает ли клиника в выходные дни и для экстренных обращений?',
      en: 'What are the weekend and urgent care hours?',
    },
    answer: {
      uz: 'Dushanbadan shanbagacha 08:00–21:00, yakshanba kuni 09:00–18:00 oralig‘ida rejali qabullar, shoshilinch holatlar uchun esa 24/7 navbatchi bo‘lim faoliyati ko‘rsatilgan (namuna ma’lumot).',
      ru: 'Плановый приём ведётся Пн–Сб с 08:00 до 21:00 и Вс с 09:00 до 18:00, а дежурный пост экстренной помощи указан как 24/7 (демонстрационные данные).',
      en: 'Scheduled consultations run Mon–Sat 08:00–21:00 and Sun 09:00–18:00, with 24/7 urgent triage listed as sample schedule information.',
    },
  },
  {
    id: 'faq-5',
    question: {
      uz: 'Bemor kabinetida qanday imkoniyatlar bor?',
      ru: 'Какие функции доступны в личном кабинете пациента?',
      en: 'What can I manage inside the Patient Portal?',
    },
    answer: {
      uz: 'Bemor kabinetida shaxsiy profil ma’lumotlarini tahrirlash, kelgusi va avvalgi qabullar tarixini ko‘rish, qabulni bekor qilish va bildirishnomalarni boshqarish mumkin (demo autentifikatsiya).',
      ru: 'В кабинете пациента можно редактировать профиль, просматривать предстоящие и прошедшие записи, отменять бронь и управлять уведомлениями (демо-авторизация).',
      en: 'Inside the Patient Portal demo, you can update personal profile fields, inspect upcoming and past bookings, cancel an appointment, and review notifications.',
    },
  },
];
