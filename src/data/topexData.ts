import heroCampusImg from '@/src/assets/images/hero_topex_campus_1797531205863.jpg';
import germanCampusImg from '@/src/assets/images/german_program_campus_1797531205917.jpg';
import itLabImg from '@/src/assets/images/it_lab_students_1797531205816.jpg';
import chemLabImg from '@/src/assets/images/chemistry_pharma_lab_1797531206720.jpg';
import designStudioImg from '@/src/assets/images/design_hospitality_studio_1797531206782.jpg';
import dormRoomImg from '@/src/assets/images/gallery_dormitory_room_1797536853473.jpg';
import olympiadHallImg from '@/src/assets/images/gallery_olympiad_hall_1797536853578.jpg';
import libraryStudyImg from '@/src/assets/images/gallery_library_study_1797536854917.jpg';
import hotelPracticeImg from '@/src/assets/images/gallery_hotel_practice_1797536855617.jpg';
import graduationImg from '@/src/assets/images/gallery_graduation_diploma_1797536854230.jpg';
import type {
  Branch,
  Direction,
  GalleryPhoto,
  LicenseDocument,
  ObjectionCard,
  OutcomePathway,
  PartnerLogo,
  RoadmapStep,
} from '@/src/types';

export const BRAND_INFO = {
  name: 'Topex Texnikum',
  logoUrl:
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThNQEwfA6dNQIj9WGeXKiWVn_KT5lGlhrJKBQE1jLKkw&s=10',
  foundedYear: 2022,
  phones: ['+998 55 588 44 77', '+998 78 777 44 77'],
  email: 'topexinfo@topexqabul.uz',
  schedule: 'Du–Sha: 08:00 – 18:00',
  website: 'https://topextexnikum.uz',
  socials: [
    { id: 'instagram', label: 'Instagram', handle: '@topextexnikum', url: 'https://instagram.com/topextexnikum' },
    { id: 'telegram', label: 'Telegram', handle: 't.me/topextexnikum', url: 'https://t.me/topextexnikum' },
    { id: 'youtube', label: 'YouTube', handle: '@topextexnikum', url: 'https://www.youtube.com/@topextexnikum' },
    { id: 'facebook', label: 'Facebook', handle: 'topextexnikum', url: 'https://www.facebook.com/topextexnikum' },
  ] as const,
};

export const CAMPUS_IMAGES = {
  hero: heroCampusImg,
  german: germanCampusImg,
  itLab: itLabImg,
  chemLab: chemLabImg,
  designStudio: designStudioImg,
  dormRoom: dormRoomImg,
  olympiadHall: olympiadHallImg,
  libraryStudy: libraryStudyImg,
  hotelPractice: hotelPracticeImg,
  graduation: graduationImg,
};

export const PRICING_DATA = {
  studyDurationYears: 2,
  tuitionMonthlyUzs: '2 500 000',
  tuitionYearlyUzs: '20 000 000',
  dormMonthlyUzs: '1 000 000',
  dormYearlyUzs: '10 000 000',
  activeIntakeMonths: {
    ru: 'Активный набор: май – сентябрь · Приём заявок круглый год',
    uz: 'Asosiy qabul: may – sentabr · Arizalar yil davomida qabul qilinadi',
    en: 'Peak intake: May – September · Applications accepted year-round',
  },
};

export const PARTNER_LOGOS: PartnerLogo[] = [
  { id: 'bentley', logoUrl: 'https://djtinc27-cloud.github.io/topex/bentley.jpg', name: 'Bentley Hotel Tashkent', countryOrSector: 'Hospitality' },
  { id: 'bfs', logoUrl: 'https://djtinc27-cloud.github.io/topex/bfs.png', name: 'BFS — Berufsfachschule für Pflege', countryOrSector: 'Germany' },
  { id: 'bildungswerk', logoUrl: 'https://djtinc27-cloud.github.io/topex/bildungswerk.jpg', name: 'Bildungswerk', countryOrSector: 'Germany' },
  { id: 'littleme', logoUrl: 'https://djtinc27-cloud.github.io/topex/Brand_Logos-13.webp', name: 'Little Me', countryOrSector: 'Partner' },
  { id: 'bub', logoUrl: 'https://djtinc27-cloud.github.io/topex/bub.png', name: 'Bildung & Beruf / LinguaVIVA', countryOrSector: 'Germany' },
  { id: 'dkgfpf', logoUrl: 'https://djtinc27-cloud.github.io/topex/dkgfpf.png', name: 'DKG / FPF', countryOrSector: 'Partner' },
  { id: 'frankfort', logoUrl: 'https://djtinc27-cloud.github.io/topex/FRANK-FORT.png', name: 'FRANK FORT', countryOrSector: 'Partner' },
  { id: 'hilton', logoUrl: 'https://djtinc27-cloud.github.io/topex/hilton.png', name: 'Hilton Hotel & Residences Tashkent', countryOrSector: 'Hospitality' },
  { id: 'khga', logoUrl: 'https://djtinc27-cloud.github.io/topex/khga.webp', name: 'KHGA', countryOrSector: 'Hospitality' },
  { id: 'klara', logoUrl: 'https://djtinc27-cloud.github.io/topex/klara.jpg', name: 'Klara Oppenheimer Schule', countryOrSector: 'Germany' },
  { id: 'lacorte', logoUrl: 'https://djtinc27-cloud.github.io/topex/lacorte.webp', name: 'La Corte', countryOrSector: 'Partner' },
  { id: 'mendelezev', logoUrl: 'https://djtinc27-cloud.github.io/topex/mendelezev.png', name: 'РХТУ / D.I. Mendeleyev RKTU', countryOrSector: 'Chemistry & Lab' },
  { id: 'school21', logoUrl: 'https://djtinc27-cloud.github.io/topex/school21.png', name: 'Школа 21', countryOrSector: 'IT Education' },
  { id: 'tdtu', logoUrl: 'https://djtinc27-cloud.github.io/topex/tdtu.webp', name: 'TDTU', countryOrSector: 'University' },
  { id: 'telc', logoUrl: 'https://djtinc27-cloud.github.io/topex/telc.png', name: 'telc Language Tests', countryOrSector: 'Certification' },
  { id: 'thd', logoUrl: 'https://djtinc27-cloud.github.io/topex/thd.png', name: 'THD — Technische Hochschule Deggendorf', countryOrSector: 'Germany' },
  { id: 'ukschool', logoUrl: 'https://djtinc27-cloud.github.io/topex/ukschool.webp', name: 'UK School of Tashkent', countryOrSector: 'Education' },
  { id: 'usmanova', logoUrl: 'https://djtinc27-cloud.github.io/topex/usmanova.png', name: 'by Usmanova Beauty Space', countryOrSector: 'Service' },
  { id: 'vhs', logoUrl: 'https://djtinc27-cloud.github.io/topex/Volkshochschule-im-Landkreis-Cham-e.V.-Logo.png', name: 'vhs', countryOrSector: 'Germany' },
];

export const CAMPUS_GALLERY: GalleryPhoto[] = [
  {
    id: 'gal-01',
    category: 'campuses',
    imageUrl: CAMPUS_IMAGES.hero,
    title: { ru: 'Главный кампус в Чиланзаре', uz: 'Chilonzordagi bosh kampus', en: 'Chilanzar Main Campus' },
    caption: { ru: 'Собственный учебный корпус и зелёный двор', uz: 'O‘quv binosi va obodonlashtirilgan hovli', en: 'Dedicated academic building and courtyard' },
    location: { ru: 'Чиланзар', uz: 'Chilonzor', en: 'Chilanzar' },
  },
  {
    id: 'gal-02',
    category: 'campuses',
    imageUrl: CAMPUS_IMAGES.german,
    title: { ru: 'Германский техникум на Юнусабаде', uz: 'Yunusoboddagi Germaniya texnikumi', en: 'German Technical College in Yunusabad' },
    caption: { ru: 'Аудитории двойного стандарта на ул. Богишамол, 276', uz: 'Bog‘ishamol ko‘chasi, 276-uydagi xalqaro sinfxonalar', en: 'Dual-track classrooms at 276 Bogishamol St.' },
    location: { ru: 'Юнусабад', uz: 'Yunusobod', en: 'Yunusabad' },
  },
  {
    id: 'gal-03',
    category: 'classes-labs',
    imageUrl: CAMPUS_IMAGES.itLab,
    title: { ru: 'Компьютерный класс и аналитика данных', uz: 'Kompyuter sinfi va ma’lumotlar tahlili', en: 'Programming & Data Analytics Lab' },
    caption: { ru: 'Практика Python, SQL и BI-дашбордов', uz: 'Python, SQL va BI-dashbordlar amaliyoti', en: 'Hands-on Python, SQL, and BI dashboards' },
    location: { ru: 'IT-блок', uz: 'IT-blok', en: 'IT Lab' },
  },
  {
    id: 'gal-04',
    category: 'classes-labs',
    imageUrl: CAMPUS_IMAGES.chemLab,
    title: { ru: 'Аналитическая и фитохимическая лаборатория', uz: 'Analitik va fitokimyoviy laboratoriya', en: 'Analytical & Botanical Chemistry Lab' },
    caption: { ru: 'Микроскопия и анализ лекарственных растений', uz: 'Mikroskopiya va dorivor o‘simliklar tahlili', en: 'Microscopy and medicinal plant research' },
    location: { ru: 'Лаборатория', uz: 'Laboratoriya', en: 'Lab Wing' },
  },
  {
    id: 'gal-05',
    category: 'classes-labs',
    imageUrl: CAMPUS_IMAGES.designStudio,
    title: { ru: 'Студия 3D-графики и брендинга', uz: '3D grafika va brending studiyasi', en: '3D Graphics & Branding Studio' },
    caption: { ru: 'Работа с 3D-сценами и дизайн-системами', uz: '3D sahnalar va dizayn tizimlari ustida ishlash', en: '3D modeling and brand identity workstations' },
    location: { ru: 'Дизайн-студия', uz: 'Dizayn studiyasi', en: 'Design Studio' },
  },
  {
    id: 'gal-06',
    category: 'classes-labs',
    imageUrl: CAMPUS_IMAGES.hotelPractice,
    title: { ru: 'Стажировка по управлению отелем', uz: 'Mehmonxona boshqaruvi amaliyoti', en: 'Hospitality Front-Desk Internship' },
    caption: { ru: 'Отработка стандартов сервиса в отелях-партнёрах', uz: 'Hamkor mehmonxonalarda xizmat standartlari amaliyoti', en: 'Guest service training with partner 5-star hotels' },
    location: { ru: 'Ташкент · Отели', uz: 'Toshkent · Mehmonxonalar', en: 'Partner Hotels' },
  },
  {
    id: 'gal-07',
    category: 'dorm-events',
    imageUrl: CAMPUS_IMAGES.dormRoom,
    title: { ru: 'Студенческое общежитие Topex', uz: 'Topex talabalar yotoqxonasi', en: 'Topex Student Dormitory' },
    caption: { ru: '1 000 000 сум/мес · 10 000 000 сум/год', uz: 'Oyiga 1 000 000 so‘m · Yiliga 10 000 000 so‘m', en: '1,000,000 UZS/mo · 10,000,000 UZS/yr' },
    location: { ru: 'Общежитие', uz: 'Yotoqxona', en: 'Dormitory' },
  },
  {
    id: 'gal-08',
    category: 'dorm-events',
    imageUrl: CAMPUS_IMAGES.olympiadHall,
    title: { ru: 'Олимпиады и письменные экзамены', uz: 'Olimpiadalar va yozma imtihonlar', en: 'Academic Olympiads & Written Exams' },
    caption: { ru: 'Подготовка по математике и профильным предметам', uz: 'Matematika va ixtisoslik fanlaridan tayyorgarlik', en: 'Mathematics and subject Olympiad preparation' },
    location: { ru: 'Лекционный зал', uz: 'Ma’ruzalar zali', en: 'Exam Hall' },
  },
  {
    id: 'gal-09',
    category: 'campuses',
    imageUrl: CAMPUS_IMAGES.libraryStudy,
    title: { ru: 'Читальный зал и коворкинг', uz: 'O‘quv zali va kovorking', en: 'Reading Hall & Study Lounge' },
    caption: { ru: 'Самоподготовка и командные проекты после пар', uz: 'Darsdan so‘ng mustaqil va jamoaviy ish', en: 'Quiet study zone and team project tables' },
    location: { ru: 'Кампус', uz: 'Kampus', en: 'Campus Library' },
  },
  {
    id: 'gal-10',
    category: 'dorm-events',
    imageUrl: CAMPUS_IMAGES.graduation,
    title: { ru: 'Вручение дипломов гос. образца', uz: 'Davlat namunasidagi diplom topshirish', en: 'State Diploma Graduation Day' },
    caption: { ru: 'Выпускники 2-летней программы Topex Texnikum', uz: '2 yillik Topex Texnikum dasturi bitiruvchilari', en: 'Graduates of the 2-year accredited program' },
    location: { ru: 'Выпуск', uz: 'Bitiruv', en: 'Graduation' },
  },
];

export const DIRECTIONS: Direction[] = [
  {
    id: 'programming',
    code: '01',
    category: 'it-design',
    title: { ru: 'Программирование', uz: 'Dasturlash', en: 'Software Engineering' },
    summary: {
      ru: 'Алгоритмы, Python, веб-разработка, базы данных и архитектура клиент-серверных систем.',
      uz: 'Algoritmlar, Python, veb-dasturlash, ma’lumotlar bazalari va mijoz-server tizimlari.',
      en: 'Algorithms, Python, full-stack web engineering, databases, and client-server architecture.',
    },
    outcome: {
      ru: '4 проекта в портфолио · Стажировка в IT',
      uz: 'Portfelda 4 ta loyiha · IT-amaliyot',
      en: '4 portfolio projects · IT internship track',
    },
    duration: { ru: '2 года · Очно', uz: '2 yil · Kunduzgi', en: '2 years · On-campus' },
    image: CAMPUS_IMAGES.itLab,
  },
  {
    id: 'graphics-design',
    code: '02',
    category: 'it-design',
    title: { ru: 'Компьютерная графика и дизайн', uz: 'Kompyuter grafikasi va dizayn', en: 'Computer Graphics & Design' },
    summary: {
      ru: '3D-моделирование, айдентика, UI-интерфейсы и коммерческий визуальный контент.',
      uz: '3D modellashtirish, brending, UI interfeyslar va tijorat vizual kontenti.',
      en: '3D modeling, brand identity, UI design systems, and commercial visual production.',
    },
    outcome: {
      ru: 'Дизайн-бук и 3D-кейсы · Работа в студиях',
      uz: 'Dizayn-buk va 3D keyslar · Studiyalarda ish',
      en: 'Design book & 3D showcase · Agency readiness',
    },
    duration: { ru: '2 года · Очно', uz: '2 yil · Kunduzgi', en: '2 years · On-campus' },
    image: CAMPUS_IMAGES.designStudio,
  },
  {
    id: 'data-analytics',
    code: '03',
    category: 'it-design',
    title: { ru: 'Аналитик цифровых данных', uz: 'Raqamli ma’lumotlar tahlilchisi', en: 'Digital Data Analytics' },
    summary: {
      ru: 'SQL, BI-дашборды, очистка данных и автоматизация бизнес-отчётности.',
      uz: 'SQL, BI-dashbordlar, ma’lumotlarni qayta ishlash va biznes hisobotlari.',
      en: 'SQL querying, BI dashboards, data pipelines, and automated business reporting.',
    },
    outcome: {
      ru: 'Кейсы на реальных данных · Финтех и ритейл',
      uz: 'Real ma’lumotlarda keyslar · Fintex va savdo',
      en: 'Real-dataset cases · Fintech & retail careers',
    },
    duration: { ru: '2 года · Очно', uz: '2 yil · Kunduzgi', en: '2 years · On-campus' },
  },
  {
    id: 'marketing-agro',
    code: '04',
    category: 'business-hospitality',
    title: { ru: 'Маркетинг и агробизнес', uz: 'Marketing va agrobiznes', en: 'Marketing & Agribusiness' },
    summary: {
      ru: 'Цифровой маркетинг, юнит-экономика и управление цепочками поставок в АПК.',
      uz: 'Raqamli marketing, unit-iqtisodiyot va agrar sektorda ta’minot boshqaruvi.',
      en: 'Digital marketing, unit economics, and agricultural supply-chain management.',
    },
    outcome: {
      ru: 'Рекламные запуски · Агропредприятия',
      uz: 'Reklama kampaniyalari · Agrokorxonalar',
      en: 'Live ad campaigns · Agribusiness partners',
    },
    duration: { ru: '2 года · Очно', uz: '2 yil · Kunduzgi', en: '2 years · On-campus' },
  },
  {
    id: 'banking',
    code: '05',
    category: 'business-hospitality',
    title: { ru: 'Банковское дело', uz: 'Bank ishi', en: 'Banking & Finance' },
    summary: {
      ru: 'Финансовый учёт, кредитный скоринг, кассовые операции и банковский сервис.',
      uz: 'Moliyaviy hisob, kredit skoringi, kassa operatsiyalari va bank xizmatlari.',
      en: 'Financial accounting, credit scoring, treasury operations, and retail banking.',
    },
    outcome: {
      ru: 'База для профильных вузов и банков',
      uz: 'Sohaviy OTM va banklar uchun tayyorlov',
      en: 'University prep & commercial bank placement',
    },
    duration: { ru: '2 года · Очно', uz: '2 yil · Kunduzgi', en: '2 years · On-campus' },
  },
  {
    id: 'hotel-management',
    code: '06',
    category: 'business-hospitality',
    title: { ru: 'Управление отелем', uz: 'Mehmonxona boshqaruvi', en: 'Hotel & Hospitality Management' },
    summary: {
      ru: 'Операционный менеджмент отелей, туризм и стандарты гостеприимства 5★.',
      uz: 'Mehmonxona operatsion menejmenti, turizm va 5★ xizmat ko‘rsatish standartlari.',
      en: 'Hotel operations, international tourism, and 5-star guest experience standards.',
    },
    outcome: {
      ru: 'Практика в Hilton и Bentley Tashkent',
      uz: 'Hilton va Bentley Tashkent mehmonxonalarida amaliyot',
      en: 'Internships at Hilton & Bentley Tashkent',
    },
    duration: { ru: '2 года · Очно', uz: '2 yil · Kunduzgi', en: '2 years · On-campus' },
  },
  {
    id: 'lab-analyst',
    code: '07',
    category: 'lab-bio',
    title: { ru: 'Лаборант-аналитик', uz: 'Laborant-tahlilchi', en: 'Analytical Lab Technician' },
    summary: {
      ru: 'Химические и инструментальные методы анализа, контроль качества и протоколы.',
      uz: 'Kimyoviy va instrumental tahlil, sifat nazorati va laboratoriya protokollari.',
      en: 'Chemical and instrumental testing, quality assurance, and laboratory protocols.',
    },
    outcome: {
      ru: 'Лабораторная практика · Партнёрство с РХТУ',
      uz: 'Laboratoriya amaliyoti · RXTU bilan hamkorlik',
      en: 'Hands-on lab work · RKTU partnership',
    },
    duration: { ru: '2 года · Очно', uz: '2 yil · Kunduzgi', en: '2 years · On-campus' },
    image: CAMPUS_IMAGES.chemLab,
  },
  {
    id: 'medicinal-plants',
    code: '08',
    category: 'lab-bio',
    title: { ru: 'Лаборант лекарственных растений', uz: 'Dorivor o‘simliklar laboranti', en: 'Medicinal Botany Technician' },
    summary: {
      ru: 'Выращивание, экстракция и фитохимическая экспертиза лекарственного сырья.',
      uz: 'Dorivor o‘simliklarni yetishtirish, ekstraksiya va fitokimyoviy ekspertiza.',
      en: 'Cultivation, extraction, and phytochemical analysis of medicinal botanicals.',
    },
    outcome: {
      ru: 'Фармацевтические и агробио-лаборатории',
      uz: 'Farmatsevtika va agrobio-laboratoriyalar',
      en: 'Pharmaceutical and agrobio laboratory track',
    },
    duration: { ru: '2 года · Очно', uz: '2 yil · Kunduzgi', en: '2 years · On-campus' },
  },
];

export const LICENSE_DOCUMENTS: LicenseDocument[] = [
  {
    id: 'main',
    title: {
      ru: 'Основная государственная лицензия',
      uz: 'Asosiy davlat litsenziyasi',
      en: 'Main State Educational License',
    },
    url: 'https://topextexnikum.uz/assets/license/license-main.jpg',
  },
  {
    id: 'dir-1',
    title: {
      ru: 'Приложение №1 — Перечень направлений',
      uz: '1-ilova — Yo‘nalishlar ro‘yxati',
      en: 'Appendix 1 — Licensed Programs',
    },
    url: 'https://topextexnikum.uz/assets/license/license-directions.jpg',
  },
  {
    id: 'dir-2',
    title: {
      ru: 'Приложение №2 — Перечень направлений',
      uz: '2-ilova — Yo‘nalishlar ro‘yxati',
      en: 'Appendix 2 — Licensed Programs',
    },
    url: 'https://topextexnikum.uz/assets/license/license-directions-2.jpg',
  },
  {
    id: 'dir-3',
    title: {
      ru: 'Приложение №3 — Перечень направлений',
      uz: '3-ilova — Yo‘nalishlar ro‘yxati',
      en: 'Appendix 3 — Licensed Programs',
    },
    url: 'https://topextexnikum.uz/assets/license/license-directions-3.jpg',
  },
];

export const BRANCHES: Branch[] = [
  {
    id: 'chilonzor',
    isMain: true,
    name: {
      ru: 'Чиланзар (Главный)',
      uz: 'Chilonzor (Bosh filial)',
      en: 'Chilanzar (Main)',
    },
    district: { ru: 'Чиланзарский район', uz: 'Chilonzor tumani', en: 'Chilanzar District' },
    address: "Toshkent shahri, Chilonzor tumani, Xalqlar Do‘stligi MFY, Cho‘ponota ko‘chasi, 39-uy",
    coordinatesDms: `41°17'00.7"N 69°12'37.9"E`,
    lat: 41.283528,
    lng: 69.210528,
    schedule: 'Du–Sha: 08:00 – 18:00',
    note: {
      ru: 'Головной кампус с 2022 года: приёмная комиссия, основные лаборатории и учебные классы.',
      uz: '2022-yildan bosh kampus: qabul komissiyasi, asosiy laboratoriyalar va o‘quv xonalari.',
      en: 'Headquarters campus since 2022: admissions office, core labs, and main lecture rooms.',
    },
  },
  {
    id: 'sergeli',
    name: { ru: 'Сергели', uz: 'Sergeli', en: 'Sergeli' },
    district: { ru: 'Сергелийский район', uz: 'Sergeli tumani', en: 'Sergeli District' },
    address: 'Сиргали-3, улица Янги Сиргали йули, 49',
    altAddress: "Sirg'ali-3, Yangi Sirg'ali yo'li ko'chasi, 49-uy",
    coordinatesDms: `41°12'41.3"N 69°13'51.6"E`,
    lat: 41.211472,
    lng: 69.231,
    schedule: 'Du–Sha: 08:00 – 18:00',
    note: {
      ru: 'Очный кампус в Сергели-3 для быстрого доступа из южных районов Ташкента.',
      uz: 'Toshkentning janubiy tumanlari uchun Sergeli-3 da joylashgan kunduzgi kampus.',
      en: 'Dedicated campus in Sergeli-3 serving southern Tashkent districts.',
    },
  },
  {
    id: 'yunusobod',
    name: { ru: 'Юнусабад (Богишамол)', uz: 'Yunusobod (Bog‘ishamol)', en: 'Yunusabad (Bogishamol)' },
    district: { ru: 'Юнусабадский район', uz: 'Yunusobod tumani', en: 'Yunusabad District' },
    address: 'Юнусабадский район, ул. Богишамол, 276',
    altAddress: "Yunusobod tumani, Bog'ishamol ko'chasi, 276-uy",
    coordinatesDms: `41°21'03.3"N 69°19'40.6"E`,
    lat: 41.350917,
    lng: 69.327944,
    schedule: 'Du–Sha: 08:00 – 18:00',
    note: {
      ru: 'Северный кампус на улице Богишамол, 276 рядом с ключевыми транспортными развязками.',
      uz: 'Bog‘ishamol ko‘chasi, 276-uyda joylashgan shimoliy kampus.',
      en: 'Northern campus on Bogishamol Street 276 near major transit corridors.',
    },
  },
  {
    id: 'german',
    isPriority: true,
    name: {
      ru: 'Германский техникум (Юнусабад)',
      uz: 'Germaniya texnikumi (Yunusobod)',
      en: 'German Technical College (Yunusabad)',
    },
    district: {
      ru: 'Юнусабад · ул. Богишамол, 276',
      uz: 'Yunusobod · Bog‘ishamol, 276',
      en: 'Yunusabad · 276 Bogishamol St.',
    },
    address: 'Юнусабадский район, ул. Богишамол, 276',
    altAddress: "Yunusobod tumani, Bog'ishamol ko'chasi, 276-uy (Германский техникум)",
    coordinatesDms: `41°21'03.3"N 69°19'40.6"E`,
    lat: 41.350917,
    lng: 69.327944,
    schedule: 'Du–Sha: 08:00 – 18:00',
    note: {
      ru: 'Приоритетная программа на базе кампуса в Юнусабаде (Богишамол, 276): стандарты THD Deggendorf, Bildungswerk, Klara Oppenheimer Schule, BFS, vhs и telc.',
      uz: 'Yunusobod (Bog‘ishamol, 276) kampusidagi ustuvor dastur: THD Deggendorf, Bildungswerk, Klara Oppenheimer Schule, BFS, vhs va telc standartlari.',
      en: 'Priority program at Yunusabad (276 Bogishamol St.) partnered with THD Deggendorf, Bildungswerk, Klara Oppenheimer Schule, BFS, vhs, and telc.',
    },
  },
];

export const OUTCOMES_PATHWAYS: OutcomePathway[] = [
  {
    id: 'after-9-11',
    badge: { ru: '9 и 11 классы', uz: '9 va 11-sinflar', en: 'Grades 9 & 11' },
    title: {
      ru: 'Государственный диплом вместо потери 2 лет',
      uz: '2 yilni yo‘qotmasdan davlat diplomi',
      en: 'Accredited State Diploma in 2 Years',
    },
    description: {
      ru: 'За 2 года очного обучения ученик осваивает прикладную профессию с нуля и получает документ государственного образца.',
      uz: '2 yillik kunduzgi ta’lim davomida o‘quvchi kasbni noldan egallaydi va davlat namunasidagi diplom oladi.',
      en: 'Students master an applied profession from scratch and graduate with an officially recognized state diploma.',
    },
    highlights: [
      { ru: 'Полноценное портфолио и стажировки', uz: 'Real portfel va amaliyot', en: 'Portfolio projects & internships' },
      { ru: 'Узбекский или русский язык на выбор', uz: 'O‘zbek yoki rus tili tanlovi', en: 'Uzbek or Russian study track' },
    ],
  },
  {
    id: 'olympiads-uni',
    badge: { ru: 'Олимпиады и вузы', uz: 'Olimpiada va OTM', en: 'Olympiads & University' },
    title: {
      ru: 'Готовность к олимпиадам и поступлению в вузы',
      uz: 'Olimpiadalar va OTMlarga tayyorgarlik',
      en: 'Olympiad Prep & University Readiness',
    },
    description: {
      ru: '50+ преподавателей-практиков усиливают математику, языки и профильные дисциплины без переплаты отдельным репетиторам.',
      uz: '50 dan ortiq amaliyotchi o‘qituvchilar alohida repetitorlarsiz matematika va ixtisoslik fanlarini kuchaytiradi.',
      en: '50+ practicing instructors train students in math, core subjects, and academic Olympiads without extra tutor fees.',
    },
    highlights: [
      { ru: 'Поддержка партнёрских вузов (TDTU, РХТУ)', uz: 'Hamkor OTMlar (TDTU, RXTU)', en: 'University links (TDTU, RKTU)' },
      { ru: 'Индивидуальный контроль успеваемости', uz: 'O‘zlashtirishning shaxsiy nazorati', en: 'Continuous academic tracking' },
    ],
  },
  {
    id: 'german-career',
    badge: { ru: 'Юнусабад · Богишамол', uz: 'Yunusobod · Bog‘ishamol', en: 'Yunusabad · Bogishamol' },
    title: {
      ru: 'Германский техникум и выход на международный рынок',
      uz: 'Germaniya texnikumi va xalqaro karyera',
      en: 'German Technical College Advantage',
    },
    description: {
      ru: 'Специализированная программа на Юнусабаде (Богишамол, 276) с фокусом на немецкие стандарты профессии и сертификацию telc.',
      uz: 'Yunusobod (Bog‘ishamol, 276) filialida nemis standartlari va telc sertifikatlashga yo‘naltirilgan maxsus dastur.',
      en: 'Priority Yunusabad campus track aligned with German technical standards and telc language certification.',
    },
    highlights: [
      { ru: 'Партнёры: THD, Bildungswerk, vhs, BFS', uz: 'Hamkorlar: THD, Bildungswerk, vhs, BFS', en: 'Partners: THD, Bildungswerk, vhs, BFS' },
      { ru: 'Стажировки в Hilton, Bentley, Школе 21', uz: 'Hilton, Bentley, School 21 amaliyotlari', en: 'Internships at Hilton, Bentley, School 21' },
    ],
  },
];

export const STUDY_ROADMAP: RoadmapStep[] = [
  {
    step: '01',
    period: { ru: 'День 1', uz: '1-kun', en: 'Day 1' },
    title: { ru: 'Заявка и вступительный экзамен', uz: 'Ariza va kirish imtihoni', en: 'Application & Entrance Exam' },
    detail: {
      ru: 'Письменное тестирование по математике и родному языку на узбекском или русском.',
      uz: 'O‘zbek yoki rus tilida matematika va ona tilidan yozma imtihon.',
      en: 'Written test in Mathematics and Native Language (Uzbek or Russian).',
    },
  },
  {
    step: '02',
    period: { ru: 'До 3 раб. дней', uz: '3 ish kunigacha', en: 'Within 3 business days' },
    title: { ru: 'Результаты, договор и гранты', uz: 'Natija, shartnoma va grantlar', en: 'Results, Contract & Grants' },
    detail: {
      ru: 'Сообщение баллов по телефону, учёт грантов и подписание договора.',
      uz: 'Ballar telefon orqali xabar qilinadi, grantlar hisobga olinadi.',
      en: 'Scores delivered within 3 business days; applicable grants applied directly.',
    },
  },
  {
    step: '03',
    period: { ru: '1-й курс', uz: '1-kurs', en: 'Year 1' },
    title: { ru: 'База профессии и переводной экзамен', uz: 'Kasb asosi va o‘tish imtihoni', en: 'Core Training & Written Progression' },
    detail: {
      ru: 'Очная теория + практика в лабораториях. Переход на 2-й курс — по письменному экзамену.',
      uz: 'Kunduzgi nazariya va laboratoriya. 2-kursga o‘tish yozma imtihon orqali.',
      en: 'On-campus labs and core modules; progression to Year 2 via written exams.',
    },
  },
  {
    step: '04',
    period: { ru: '2-й курс · Финал', uz: '2-kurs · Yakun', en: 'Year 2 · Graduation' },
    title: { ru: 'Стажировка и диплом гос. образца', uz: 'Amaliyot va davlat diplomi', en: 'Internship & State Diploma' },
    detail: {
      ru: 'Проектная практика у партнёров, итоговая аттестация и выдача государственного диплома.',
      uz: 'Hamkorlarda amaliyot, yakuniy attestatsiya va davlat diplomi.',
      en: 'Partner internships, final assessment, and official state-standard diploma.',
    },
  },
];

export const ADMISSION_STEPS = [
  {
    step: '01',
    title: { ru: 'Подача заявки', uz: 'Ariza topshirish', en: 'Submit Application' },
    description: {
      ru: 'Онлайн за 1 минуту или в приёмной комиссии (заявки открыты круглый год, пик набора — май–сентябрь).',
      uz: '1 daqiqada onlayn yoki qabul komissiyasida (arizalar yil davomida, asosiy qabul — may–sentabr).',
      en: 'Apply online in 1 minute or on campus (year-round intake, peak season May–September).',
    },
  },
  {
    step: '02',
    title: { ru: 'Вступительный экзамен', uz: 'Kirish imtihoni', en: 'Entrance Exam' },
    description: {
      ru: 'Математика и родной язык в письменном формате на узбекском или русском языке.',
      uz: 'Matematika va ona tili fanlaridan o‘zbek yoki rus tilida yozma imtihon.',
      en: 'Written Math and Native Language exam in Uzbek or Russian.',
    },
  },
  {
    step: '03',
    title: { ru: 'Результаты за 3 дня', uz: '3 ish kunida natija', en: 'Results in 3 Days' },
    description: {
      ru: 'Проверка работ и уведомление абитуриента по телефону в течение 3 рабочих дней.',
      uz: 'Ishlar tekshiriladi va 3 ish kuni ichida telefon orqali xabar beriladi.',
      en: 'Grading completed and communicated by phone within 3 business days.',
    },
  },
  {
    step: '04',
    title: { ru: 'Договор и грант', uz: 'Shartnoma va grant', en: 'Enrollment & Grants' },
    description: {
      ru: 'Подписание договора на 2 года обучения. При наличии гранта скидка фиксируется сразу.',
      uz: '2 yillik shartnoma imzolanadi. Grant mavjud bo‘lsa darhol hisobga olinadi.',
      en: 'Sign the 2-year enrollment contract with any earned grant applied immediately.',
    },
  },
];

export const OBJECTIONS_MATRIX: ObjectionCard[] = [
  {
    id: 'legitimacy',
    concern: {
      ru: '«Частный техникум — точно ли диплом признаётся?»',
      uz: '«Xususiy texnikum diplomi rasman tan olinadimi?»',
      en: '“Is a private college diploma officially recognized?”',
    },
    proof: {
      ru: 'Государственная лицензия подтверждена на все 8 направлений (4 официальных скана открыты на сайте). Выпускники получают диплом государственного образца.',
      uz: 'Barcha 8 ta yo‘nalish uchun davlat litsenziyasi tasdiqlangan (saytda 4 ta skan mavjud). Bitiruvchilar davlat namunasidagi diplom oladi.',
      en: 'State license covers all 8 programs (4 official scans published on site). Graduates receive a state-standard diploma.',
    },
    metric: { ru: '8 / 8 направлений с лицензией', uz: '8 / 8 litsenziyalangan yo‘nalish', en: '8 / 8 licensed programs' },
  },
  {
    id: 'value',
    concern: {
      ru: '«Дорого по сравнению с обычной школой и репетиторами»',
      uz: '«Maktab va repetitorlarga nisbatan qimmat emasmi?»',
      en: '“How does tuition compare to school + private tutors?”',
    },
    proof: {
      ru: '2 500 000 сум/мес или 20 000 000 сум/год (экономия 5 млн при оплате за год). Сюда уже входят профильная практика, 50+ педагогов, подготовка к олимпиадам и гранты.',
      uz: 'Oyiga 2 500 000 so‘m yoki yiliga 20 000 000 so‘m. Bunga amaliyot, 50+ o‘qituvchi, olimpiadalarga tayyorgarlik va grant imkoniyati kiradi.',
      en: '2,500,000 UZS/mo or 20,000,000 UZS/yr (save 5M annually). Includes labs, 50+ instructors, Olympiad prep, and merit grants.',
    },
    metric: { ru: '20 млн сум / год · Есть гранты', uz: '20 mln so‘m / yil · Grantlar bor', en: '20M UZS / yr · Grants available' },
  },
  {
    id: 'distance-dorm',
    concern: {
      ru: '«Далеко ездить или студент из другого региона»',
      uz: '«Yo‘l uzoq bo‘lsa yoki viloyatdan kelsak-chi?»',
      en: '“What about commute distance or students from outside Tashkent?”',
    },
    proof: {
      ru: '4 локации в Ташкенте: головной филиал на Чиланзаре, Сергели, Юнусабад (Богишамол, 276) и Германский техникум на Юнусабаде. Для иногородних — общежитие за 1 млн сум/мес.',
      uz: 'Toshkentda 4 ta manzil: Chilonzor bosh filiali, Sergeli, Yunusobod (Bog‘ishamol, 276) va Germaniya texnikumi. Yotoqxona oyiga 1 mln so‘m.',
      en: '4 Tashkent campuses (Chilanzar HQ, Sergeli, Yunusabad Bogishamol 276, plus German Track in Yunusabad) + dormitory at 1M UZS/mo.',
    },
    metric: { ru: '4 филиала · Общежитие 1 млн/мес', uz: '4 filial · Yotoqxona 1 mln/oy', en: '4 campuses · Dorm 1M UZS/mo' },
  },
  {
    id: 'exams-anxiety',
    concern: {
      ru: '«Ребёнок переживает, что не сдаст вступительный экзамен»',
      uz: '«Bola kirish imtihonidan o‘ta olmasligidan qo‘rqsa-chi?»',
      en: '“What if the student is anxious about entrance exams?”',
    },
    proof: {
      ru: 'Письменный экзамен только по базовой математике и родному языку на узбекском или русском языке. Результаты объявляются за 3 рабочих дня; обучение строится с нуля.',
      uz: 'Imtihon faqat matematika va ona tilidan o‘zbek yoki rus tilida yozma o‘tadi. Natijalar 3 ish kunida chiqadi; o‘qish noldan olib boriladi.',
      en: 'Written Math + Native Language exam in Uzbek or Russian, results in 3 business days, and curricula start from zero.',
    },
    metric: { ru: 'Ответ за 3 рабочих дня', uz: '3 ish kunida natija', en: '3-day turnaround' },
  },
  {
    id: 'career-language',
    concern: {
      ru: '«Будет ли реальная практика, вуз и удобный язык?»',
      uz: '«Real amaliyot, OTMga kirish va til tanlovi bormi?»',
      en: '“Are there real internships, university paths, and language options?”',
    },
    proof: {
      ru: '19 партнёров (Hilton, Bentley, Школа 21, РХТУ, TDTU, THD Deggendorf и др.), 50+ преподавателей-практиков и полноценные группы на узбекском и русском языках.',
      uz: '19 ta hamkor (Hilton, Bentley, School 21, RXTU, TDTU, THD Deggendorf), 50+ amaliyotchi ustozlar va o‘zbek/rus tillarida guruhlar.',
      en: '19 partner organizations (Hilton, Bentley, School 21, RKTU, TDTU, THD Deggendorf), 50+ practitioners, and Uzbek/Russian tracks.',
    },
    metric: { ru: '19 партнёров · Узб / Рус', uz: '19 hamkor · O‘zb / Rus', en: '19 partners · UZ / RU tracks' },
  },
];

export const UI_COPY = {
  ru: {
    nav: {
      directions: 'Направления',
      advantages: 'Преимущества',
      admissions: 'Приём и цены',
      branches: 'Филиалы',
      news: 'Новости',
      cta: 'Подать заявку',
    },
    hero: {
      kicker: 'Ташкент · С 2022 года · Государственная лицензия',
      title: 'Офлайн-техникум с государственным дипломом и 8 профессиями',
      subtitle:
        'Двухлетняя очная подготовка для учеников 9–11 классов и начинающих специалистов на узбекском и русском языках. 4 филиала в Ташкенте и Германский техникум на Юнусабаде.',
      primaryCta: 'Подать заявку',
      secondaryCta: 'Спросить AI-консультанта',
      stats: [
        { value: '700+', label: 'учеников на очном обучении' },
        { value: '50+', label: 'преподавателей-практиков' },
        { value: '4', label: 'филиала в Ташкенте' },
        { value: '8', label: 'лицензированных направлений' },
      ],
    },
    marquee: {
      title: 'Партнёры по практике, сертификации и международным программам',
    },
    advantages: {
      title: 'Почему выбирают Topex Texnikum',
      subtitle: 'Документы, кампусы и практика, на которых строится обучение',
      germanBadge: 'Приоритетная программа · Юнусабад (Богишамол, 276)',
      germanTitle: 'Германский техникум Topex',
      germanDesc:
        'Усиленная траектория в кампусе на Юнусабаде (Богишамол, 276) по стандартам немецких партнёров: THD Deggendorf, Bildungswerk, Klara Oppenheimer Schule, BFS, vhs и сертификация telc.',
      licenseBtn: 'Открыть 4 скана лицензии',
      items: [
        {
          num: '01',
          title: 'Диплом государственного образца',
          text: 'Официальная лицензия подтверждена на все 8 направлений. Выпускник получает признанный документ о среднем специальном образовании.',
        },
        {
          num: '02',
          title: '50+ преподавателей-практиков',
          text: 'Занятия ведут специалисты из IT, банковского дела, дизайна, лабораторий и гостиничного бизнеса + подготовка к олимпиадам.',
        },
        {
          num: '03',
          title: '4 локации и общежитие',
          text: 'Головной филиал на Чиланзаре, Сергели, Юнусабад (Богишамол, 276) и Германский техникум. Общежитие — 1 000 000 сум/мес.',
        },
        {
          num: '04',
          title: 'Прозрачные письменные экзамены',
          text: 'Поступление по математике и родному языку (узб/рус) за 3 рабочих дня. Перевод с курса на курс — письменный экзамен.',
        },
      ],
    },
    outcomes: {
      title: 'Траектории выпускников и карьерные результаты',
      subtitle: 'Чёткий маршрут после 9 и 11 классов без потери времени',
    },
    directions: {
      title: '8 направлений обучения',
      subtitle: '2 года очной практики — обучение с нуля или повышение квалификации',
      filters: {
        all: 'Все 8 направлений',
        'it-design': 'IT и дизайн',
        'business-hospitality': 'Бизнес и отели',
        'lab-bio': 'Лаборатории',
      },
      applyBtn: 'Выбрать направление',
    },
    roadmap: {
      title: 'Как проходит учёба и экзамены за 2 года',
      subtitle: 'От вступительного теста до государственного диплома',
    },
    gallery: {
      title: 'Фотоальбом кампусов и студенческой жизни',
      subtitle: 'Аудитории, лаборатории, общежитие, олимпиады и стажировки',
      filters: {
        all: 'Все фото (10)',
        campuses: 'Кампусы',
        'classes-labs': 'Занятия и лаборатории',
        'dorm-events': 'Общежитие и события',
      },
    },
    admissions: {
      title: 'Стоимость обучения, этапы приёма и ответы на вопросы',
      subtitle: 'Фиксированные условия в узбекских сумах на 2026/2027 учебный год',
      tuitionTitle: 'Обучение (2 года)',
      tuitionMonth: '2 500 000 сум / мес',
      tuitionYear: '20 000 000 сум / год',
      dormTitle: 'Общежитие',
      dormMonth: '1 000 000 сум / мес',
      dormYear: '10 000 000 сум / год',
      grantsNote: 'При зачислении учитываются гранты. Основной набор — май–сентябрь, подача заявок — круглый год.',
      objectionsTitle: 'Главные вопросы родителей и абитуриентов',
    },
    branches: {
      title: 'Филиалы на карте Ташкента и контакты',
      subtitle: 'Чиланзар — главный филиал; Германский техникум расположен в Юнусабаде (ул. Богишамол, 276)',
      copyAddress: 'Скопировать адрес',
      copyCoords: 'Скопировать координаты',
      copied: 'Скопировано',
      mapLabel: 'Интерактивная карта выбранного филиала',
    },
    news: {
      title: 'Новости и события техникума',
      subtitle: 'Публикации приёмной комиссии, итоги олимпиад и партнёрские программы',
      showAll: 'Посмотреть все (до 50)',
      showRecent: 'Показать последние 15',
      readMore: 'Читать полностью',
      empty: 'Пока нет опубликованных новостей. Актуальное расписание можно уточнить у AI-консультанта или по телефону.',
      error: 'Не удалось загрузить новости из базы данных. Уточните актуальную информацию по телефону приёмной комиссии.',
    },
    consultationStrip: {
      title: 'Нужна помощь с выбором направления или филиала?',
      subtitle: 'Задайте вопрос приёмной комиссии, напишите в Telegram или спросите AI-консультанта за 30 секунд.',
      applyBtn: 'Подать заявку',
      telegramBtn: 'Написать в Telegram',
      aiBtn: 'Спросить AI-консультанта',
    },
    form: {
      title: 'Подать заявку на поступление',
      subtitle: 'Заявка отправляется напрямую в приёмную комиссию и Telegram-бот @TopExTexnikum_bot.',
      nameLabel: 'Имя и фамилия ученика или родителя',
      namePlaceholder: 'Например, Азиз Каримов',
      phoneLabel: 'Номер телефона',
      directionLabel: 'Направление обучения',
      languageLabel: 'Язык обучения и экзамена',
      branchLabel: 'Удобный филиал',
      consentLabel: 'Согласен на обработку персональных данных для консультации по поступлению',
      submitBtn: 'Отправить заявку',
      submitting: 'Отправка...',
      successTitle: 'Заявка принята',
      successBody: 'Мы передали контакты в приёмную комиссию Topex Texnikum. Повторная отправка доступна через 5 минут.',
      newAppBtn: 'Оформить новую заявку позже',
      cooldownMsg: 'Запрос можно отправлять раз в 5 минут. Подождите ещё',
    },
    footer: {
      rights: 'Topex Texnikum · Ташкент',
    },
  },
  uz: {
    nav: {
      directions: 'Yo‘nalishlar',
      advantages: 'Afzalliklar',
      admissions: 'Qabul va narxlar',
      branches: 'Filiallar',
      news: 'Yangiliklar',
      cta: 'Ariza topshirish',
    },
    hero: {
      kicker: 'Toshkent · 2022-yildan · Davlat litsenziyasi',
      title: 'Davlat diplomi va 8 ta zamonaviy kasbga ega oflayn texnikum',
      subtitle:
        '9–11-sinf o‘quvchilari va boshlovchi mutaxassislar uchun o‘zbek va rus tillarida 2 yillik kunduzgi ta’lim. Toshkentda 4 ta filial va Yunusoboddagi Germaniya texnikumi.',
      primaryCta: 'Ariza topshirish',
      secondaryCta: 'AI-maslahatchidan so‘rash',
      stats: [
        { value: '700+', label: 'kunduzgi ta’lim o‘quvchilari' },
        { value: '50+', label: 'amaliyotchi o‘qituvchilar' },
        { value: '4', label: 'Toshkentdagi filiallar' },
        { value: '8', label: 'litsenziyalangan yo‘nalishlar' },
      ],
    },
    marquee: {
      title: 'Amaliyot, sertifikatlash va xalqaro dasturlar bo‘yicha hamkorlar',
    },
    advantages: {
      title: 'Nima uchun Topex Texnikum tanlanadi',
      subtitle: 'Ta’lim sifatini tasdiqlovchi hujjatlar, kampuslar va amaliyot',
      germanBadge: 'Ustuvor dastur · Yunusobod (Bog‘ishamol, 276)',
      germanTitle: 'Topex Germaniya texnikumi',
      germanDesc:
        'Yunusobod (Bog‘ishamol ko‘chasi, 276) kampusida Germaniya hamkorlari — THD Deggendorf, Bildungswerk, Klara Oppenheimer Schule, BFS, vhs va telc standartlari bo‘yicha kuchaytirilgan ta’lim.',
      licenseBtn: '4 ta litsenziya skanini ko‘rish',
      items: [
        {
          num: '01',
          title: 'Davlat namunasidagi diplom',
          text: 'Barcha 8 ta yo‘nalish uchun rasmiy litsenziya tasdiqlangan. Bitiruvchilar rasmiy davlat diplomini oladi.',
        },
        {
          num: '02',
          title: '50+ amaliyotchi o‘qituvchilar',
          text: 'IT, bank, dizayn, laboratoriya va mehmonxona sohasi mutaxassislari dars beradi hamda olimpiadalarga tayyorlaydi.',
        },
        {
          num: '03',
          title: '4 ta filial va yotoqxona',
          text: 'Chilonzor bosh filiali, Sergeli, Yunusobod (Bog‘ishamol, 276) va Germaniya texnikumi. Yotoqxona oyiga 1 000 000 so‘m.',
        },
        {
          num: '04',
          title: 'Shaffof yozma imtihonlar',
          text: 'Matematika va ona tilidan kirish imtihoni (o‘zbek/rus), natija 3 ish kunida. Kursdan kursga o‘tish — yozma imtihon.',
        },
      ],
    },
    outcomes: {
      title: 'Bitiruvchilar yo‘nalishi va karyera natijalari',
      subtitle: '9 va 11-sinfdan keyin vaqtni yo‘qotmaydigan aniq marshrut',
    },
    directions: {
      title: '8 ta ta’lim yo‘nalishi',
      subtitle: '2 yillik kunduzgi amaliyot — noldan o‘rganish yoki malaka oshirish',
      filters: {
        all: 'Barcha 8 yo‘nalish',
        'it-design': 'IT va dizayn',
        'business-hospitality': 'Biznes va mehmonxona',
        'lab-bio': 'Laboratoriya',
      },
      applyBtn: 'Yo‘nalishni tanlash',
    },
    roadmap: {
      title: '2 yillik o‘qish va imtihonlar xaritasi',
      subtitle: 'Kirish testidan davlat namunasidagi diplomgacha',
    },
    gallery: {
      title: 'Kampuslar va talabalar hayoti fotoalbomi',
      subtitle: 'Sinfxonalar, laboratoriyalar, yotoqxona, olimpiadalar va amaliyotlar',
      filters: {
        all: 'Barcha suratlar (10)',
        campuses: 'Kampuslar',
        'classes-labs': 'Darslar va laboratoriyalar',
        'dorm-events': 'Yotoqxona va tadbirlar',
      },
    },
    admissions: {
      title: 'O‘qish narxi, qabul bosqichlari va savol-javoblar',
      subtitle: '2026/2027-o‘quv yili uchun o‘zbek so‘midagi aniq shartlar',
      tuitionTitle: 'O‘qish (2 yil)',
      tuitionMonth: '2 500 000 so‘m / oy',
      tuitionYear: '20 000 000 so‘m / yil',
      dormTitle: 'Yotoqxona',
      dormMonth: '1 000 000 so‘m / oy',
      dormYear: '10 000 000 so‘m / yil',
      grantsNote: 'Qabulda grantlar hisobga olinadi. Asosiy qabul — may–sentabr, arizalar yil davomida qabul qilinadi.',
      objectionsTitle: 'Ota-onalar va abituriyentlarning asosiy savollari',
    },
    branches: {
      title: 'Toshkent xaritasidagi filiallar va aloqa',
      subtitle: 'Chilonzor — bosh filial; Germaniya texnikumi Yunusobodda (Bog‘ishamol ko‘chasi, 276) joylashgan',
      copyAddress: 'Manzilni nusxalash',
      copyCoords: 'Koordinatani nusxalash',
      copied: 'Nusxalandi',
      mapLabel: 'Tanlangan filialning interaktiv xaritasi',
    },
    news: {
      title: 'Texnikum yangiliklari va tadbirlari',
      subtitle: 'Qabul komissiyasi e’lonlari, olimpiada natijalari va hamkorlik dasturlari',
      showAll: 'Barchasini ko‘rish (50 tagacha)',
      showRecent: 'So‘nggi 15 tasini ko‘rish',
      readMore: 'To‘liq o‘qish',
      empty: 'Hozircha e’lon qilingan yangiliklar yo‘q. Jadvalni AI-maslahatchidan yoki telefon orqali bilib olishingiz mumkin.',
      error: 'Yangiliklarni yuklab bo‘lmadi. Qabul komissiyasi telefonlari orqali ma’lumot olishingiz mumkin.',
    },
    consultationStrip: {
      title: 'Yo‘nalish yoki filial tanlashda yordam kerakmi?',
      subtitle: 'Qabul komissiyasiga so‘rov yuboring, Telegramda yozing yoki AI-maslahatchidan javob oling.',
      applyBtn: 'Ariza topshirish',
      telegramBtn: 'Telegramga yozish',
      aiBtn: 'AI-maslahatchidan so‘rash',
    },
    form: {
      title: 'O‘qishga ariza topshirish',
      subtitle: 'Ariza to‘g‘ridan-to‘g‘ri qabul komissiyasiga va @TopExTexnikum_bot Telegram botiga yuboriladi.',
      nameLabel: 'O‘quvchi yoki ota-ona ism-familiyasi',
      namePlaceholder: 'Masalan, Aziz Karimov',
      phoneLabel: 'Telefon raqami',
      directionLabel: 'Ta’lim yo‘nalishi',
      languageLabel: 'Ta’lim va imtihon tili',
      branchLabel: 'Qulay filial',
      consentLabel: 'Qabul bo‘yicha maslahat olish uchun shaxsiy ma’lumotlarni qayta ishlashga roziman',
      submitBtn: 'Ariza yuborish',
      submitting: 'Yuborilmoqda...',
      successTitle: 'Ariza qabul qilindi',
      successBody: 'Kontaktlaringiz Topex Texnikum qabul komissiyasiga yuborildi. Qayta ariza 5 daqiqadan keyin mumkin.',
      newAppBtn: 'Keyinroq yangi ariza yuborish',
      cooldownMsg: 'So‘rovni 5 daqiqada bir marta yuborish mumkin. Yana kuting:',
    },
    footer: {
      rights: 'Topex Texnikum · Toshkent',
    },
  },
  en: {
    nav: {
      directions: 'Programs',
      advantages: 'Why Topex',
      admissions: 'Tuition & Admission',
      branches: 'Campuses',
      news: 'News',
      cta: 'Apply Now',
    },
    hero: {
      kicker: 'Tashkent · Est. 2022 · State-Licensed College',
      title: 'Offline Technical College with a State Diploma and 8 Career Tracks',
      subtitle:
        'Two-year on-campus training for grades 9–11 and career starters in Uzbek and Russian. 4 Tashkent campuses featuring our prioritized German Technical College in Yunusabad.',
      primaryCta: 'Apply Now',
      secondaryCta: 'Ask AI Advisor',
      stats: [
        { value: '700+', label: 'on-campus students' },
        { value: '50+', label: 'practicing instructors' },
        { value: '4', label: 'Tashkent campuses' },
        { value: '8', label: 'state-licensed programs' },
      ],
    },
    marquee: {
      title: 'Internship, Certification & International Education Partners',
    },
    advantages: {
      title: 'Why Families Choose Topex Texnikum',
      subtitle: 'Accreditation, campuses, and practical faculty behind every graduate',
      germanBadge: 'Priority Program · Yunusabad (276 Bogishamol St.)',
      germanTitle: 'Topex German Technical College',
      germanDesc:
        'Accelerated international track hosted at our Yunusabad campus (276 Bogishamol St.) in partnership with THD Deggendorf, Bildungswerk, Klara Oppenheimer Schule, BFS, vhs, and telc.',
      licenseBtn: 'View 4 License Scans',
      items: [
        {
          num: '01',
          title: 'State-Standard Diploma',
          text: 'Official state license verified for all 8 programs. Graduates earn an accredited secondary specialized education diploma.',
        },
        {
          num: '02',
          title: '50+ Practicing Instructors',
          text: 'Classes taught by active engineers, bankers, designers, and lab specialists, plus dedicated academic Olympiad coaching.',
        },
        {
          num: '03',
          title: '4 Campuses & Student Dormitory',
          text: 'Chilanzar HQ, Sergeli, Yunusabad (276 Bogishamol St.), and German Technical College. On-site dormitory at 1,000,000 UZS/mo.',
        },
        {
          num: '04',
          title: 'Transparent Written Exams',
          text: 'Written Math and Native Language entrance exam (Uzbek/Russian) graded within 3 business days; written course-to-course exams.',
        },
      ],
    },
    outcomes: {
      title: 'Student Outcomes & Career Pathways',
      subtitle: 'Structured academic and career progression after grades 9 and 11',
    },
    directions: {
      title: '8 Accredited Programs',
      subtitle: '2 years of practical on-campus education — start from zero or upskill',
      filters: {
        all: 'All 8 Programs',
        'it-design': 'IT & Design',
        'business-hospitality': 'Business & Hotels',
        'lab-bio': 'Science Labs',
      },
      applyBtn: 'Select Program',
    },
    roadmap: {
      title: '2-Year Study & Exam Roadmap',
      subtitle: 'From entrance testing to your state-accredited diploma',
    },
    gallery: {
      title: 'Campus & Student Life Photo Album',
      subtitle: 'Classrooms, science labs, dormitory rooms, Olympiads, and partner internships',
      filters: {
        all: 'All Photos (10)',
        campuses: 'Campuses',
        'classes-labs': 'Classes & Labs',
        'dorm-events': 'Dormitory & Events',
      },
    },
    admissions: {
      title: 'Tuition, Admission Stages & Parent FAQ',
      subtitle: 'Transparent pricing in Uzbek Som (UZS) for the 2026/2027 academic year',
      tuitionTitle: 'Tuition (2-Year Program)',
      tuitionMonth: '2,500,000 UZS / mo',
      tuitionYear: '20,000,000 UZS / yr',
      dormTitle: 'Student Dormitory',
      dormMonth: '1,000,000 UZS / mo',
      dormYear: '10,000,000 UZS / yr',
      grantsNote: 'Merit grants are applied at enrollment. Peak intake runs May–September; applications are open year-round.',
      objectionsTitle: 'Key Questions from Parents & Students',
    },
    branches: {
      title: 'Tashkent Campus Map & Contacts',
      subtitle: 'Chilanzar is our main campus; German Technical College is located in Yunusabad (276 Bogishamol St.)',
      copyAddress: 'Copy Address',
      copyCoords: 'Copy Coordinates',
      copied: 'Copied',
      mapLabel: 'Interactive Map of Selected Campus',
    },
    news: {
      title: 'College News & Announcements',
      subtitle: 'Admissions updates, Olympiad highlights, and partner programs',
      showAll: 'View All (up to 50)',
      showRecent: 'Show Latest 15',
      readMore: 'Read Full Article',
      empty: 'No published news articles yet. Ask our AI Advisor or call admissions for current schedules.',
      error: 'Unable to load news from the database right now. Please contact admissions by phone.',
    },
    consultationStrip: {
      title: 'Need Help Choosing a Program or Campus?',
      subtitle: 'Submit an inquiry, message us on Telegram, or ask our AI Advisor in 30 seconds.',
      applyBtn: 'Apply Now',
      telegramBtn: 'Message on Telegram',
      aiBtn: 'Ask AI Advisor',
    },
    form: {
      title: 'Submit an Admission Application',
      subtitle: 'Your request is delivered directly to our admissions office and @TopExTexnikum_bot.',
      nameLabel: 'Student or Parent Full Name',
      namePlaceholder: 'e.g. Aziz Karimov',
      phoneLabel: 'Phone Number',
      directionLabel: 'Program of Study',
      languageLabel: 'Study & Exam Language',
      branchLabel: 'Preferred Campus',
      consentLabel: 'I agree to personal data processing for admission consultation',
      submitBtn: 'Submit Application',
      submitting: 'Submitting...',
      successTitle: 'Application Received',
      successBody: 'Your inquiry has been sent to Topex Texnikum admissions. You can submit another request in 5 minutes.',
      newAppBtn: 'Submit another request later',
      cooldownMsg: 'You can submit one application every 5 minutes. Please wait',
    },
    footer: {
      rights: 'Topex Texnikum · Tashkent',
    },
  },
} as const;
