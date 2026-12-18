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
import teacherItImg from '@/src/assets/images/teacher_it_mentor_1797586635911.jpg';
import teacherChemImg from '@/src/assets/images/teacher_chemistry_mentor_1797586636395.jpg';
import teacherDesignImg from '@/src/assets/images/teacher_design_mentor_1797586638614.jpg';
import teacherGermanImg from '@/src/assets/images/teacher_german_mentor_1797586644993.jpg';
import type {
  Branch,
  Direction,
  GalleryPhoto,
  LicenseDocument,
  ObjectionCard,
  OutcomePathway,
  PartnerLogo,
  RoadmapStep,
  TeacherProfile,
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

export const TEACHER_PORTRAIT_FALLBACKS: Record<string, string> = {
  programming: teacherItImg,
  'data-analytics': teacherItImg,
  'lab-analyst': teacherChemImg,
  'medicinal-plants': teacherChemImg,
  'graphics-design': teacherDesignImg,
  'marketing-agro': teacherDesignImg,
  banking: teacherItImg,
  'hotel-management': teacherGermanImg,
  german: teacherGermanImg,
};

export function getTeacherPortraitFallback(directionId: string, idx = 0): string {
  if (TEACHER_PORTRAIT_FALLBACKS[directionId]) {
    return TEACHER_PORTRAIT_FALLBACKS[directionId];
  }
  const pool = [teacherItImg, teacherChemImg, teacherDesignImg, teacherGermanImg];
  return pool[idx % pool.length];
}

export const PRICING_DATA = {
  studyDurationYears: 2,
  tuitionMonthlyUzs: '2 500 000',
  tuitionYearlyUzs: '20 000 000',
  dormMonthlyUzs: '1 000 000',
  dormYearlyUzs: '10 000 000',
  activeIntakeMonths: {
    ru: 'Активный набор: май – сентябрь · Приём заявок круглый год',
    uz: 'Asosiy qabul: may – sentabr · Arizalar yil davomida qabul qilinadi',
    de: 'Hauptaufnahme: Mai – September · Bewerbungen ganzjährig möglich',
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
    imageUrl: 'https://topextexnikum.uz/assets/images/DSC03766.jpg',
    fallbackUrl: CAMPUS_IMAGES.hero,
    title: {
      ru: 'Учебная жизнь и кампус в Чиланзаре',
      uz: 'Chilonzor bosh kampusidagi ta’lim jarayoni',
      de: 'Campusleben am Hauptstandort Chilonzor',
    },
    caption: {
      ru: 'Реальные занятия в аудиториях главного филиала Topex Texnikum',
      uz: 'Topex Texnikum bosh filialining haqiqiy o‘quv darslari',
      de: 'Präsenzunterricht in den Hörsälen unseres Hauptcampus',
    },
    location: { ru: 'Чиланзар', uz: 'Chilonzor', de: 'Chilonzor' },
  },
  {
    id: 'gal-02',
    category: 'campuses',
    imageUrl: 'https://topextexnikum.uz/assets/images/DSC04055.jpg',
    fallbackUrl: CAMPUS_IMAGES.libraryStudy,
    title: {
      ru: 'Практическая работа и командные разборы',
      uz: 'Amaliy mashg‘ulotlar va jamoaviy loyihalar',
      de: 'Praxisworkshops und Projektbesprechungen',
    },
    caption: {
      ru: 'Студенты 10–11 классов и очных групп на профильной подготовке',
      uz: '10–11-sinf va kunduzgi guruh o‘quvchilari mutaxassislik amaliyotida',
      de: 'Schülerinnen und Schüler der Klassen 10–11 im Fachunterricht',
    },
    location: { ru: 'Ташкент · Topex', uz: 'Toshkent · Topex', de: 'Taschkent · Topex' },
  },
  {
    id: 'gal-03',
    category: 'campuses',
    imageUrl: CAMPUS_IMAGES.german,
    title: {
      ru: 'Германский техникум на Юнусабаде',
      uz: 'Yunusoboddagi Germaniya texnikumi',
      de: 'Deutsches Technikum in Yunusabad',
    },
    caption: {
      ru: 'Аудитории двойного стандарта на ул. Богишамол, 276',
      uz: 'Bog‘ishamol ko‘chasi, 276-uydagi xalqaro sinfxonalar',
      de: 'Duale Unterrichtsräume in der Bogishamol-Straße 276',
    },
    location: { ru: 'Юнусабад', uz: 'Yunusobod', de: 'Yunusabad' },
  },
  {
    id: 'gal-04',
    category: 'classes-labs',
    imageUrl: CAMPUS_IMAGES.itLab,
    title: {
      ru: 'Компьютерный класс и аналитика данных',
      uz: 'Kompyuter sinfi va ma’lumotlar tahlili',
      de: 'Informatik- und Datenanalyse-Labor',
    },
    caption: {
      ru: 'Практика Python, SQL и BI-дашбордов',
      uz: 'Python, SQL va BI-dashbordlar amaliyoti',
      de: 'Praxistraining in Python, SQL und BI-Dashboards',
    },
    location: { ru: 'IT-блок', uz: 'IT-blok', de: 'IT-Labor' },
  },
  {
    id: 'gal-05',
    category: 'classes-labs',
    imageUrl: CAMPUS_IMAGES.chemLab,
    title: {
      ru: 'Аналитическая и фитохимическая лаборатория',
      uz: 'Analitik va fitokimyoviy laboratoriya',
      de: 'Analytisches und phytochemisches Labor',
    },
    caption: {
      ru: 'Микроскопия и анализ лекарственных растений',
      uz: 'Mikroskopiya va dorivor o‘simliklar tahlili',
      de: 'Mikroskopie und Analyse von Heilpflanzen',
    },
    location: { ru: 'Лаборатория', uz: 'Laboratoriya', de: 'Labor' },
  },
  {
    id: 'gal-06',
    category: 'classes-labs',
    imageUrl: CAMPUS_IMAGES.designStudio,
    title: {
      ru: 'Студия 3D-графики и брендинга',
      uz: '3D grafika va brending studiyasi',
      de: 'Studio für 3D-Grafik und Design',
    },
    caption: {
      ru: 'Работа с 3D-сценами и дизайн-системами',
      uz: '3D sahnalar va dizayn tizimlari ustida ishlash',
      de: 'Arbeit an 3D-Szenen und modernen Designsystemen',
    },
    location: { ru: 'Дизайн-студия', uz: 'Dizayn studiyasi', de: 'Designstudio' },
  },
  {
    id: 'gal-07',
    category: 'classes-labs',
    imageUrl: CAMPUS_IMAGES.hotelPractice,
    title: {
      ru: 'Стажировка по управлению отелем',
      uz: 'Mehmonxona boshqaruvi amaliyoti',
      de: 'Praktikum im Hotelmanagement',
    },
    caption: {
      ru: 'Отработка стандартов сервиса в отелях-партнёрах Hilton и Bentley',
      uz: 'Hilton va Bentley hamkor mehmonxonalarida xizmat standartlari amaliyoti',
      de: 'Servicestandards in den Partnerhotels Hilton und Bentley Tashkent',
    },
    location: { ru: 'Ташкент · Отели', uz: 'Toshkent · Mehmonxonalar', de: 'Partnerhotels' },
  },
  {
    id: 'gal-08',
    category: 'dorm-events',
    imageUrl: CAMPUS_IMAGES.dormRoom,
    title: {
      ru: 'Студенческое общежитие Topex',
      uz: 'Topex talabalar yotoqxonasi',
      de: 'Topex Studentenwohnheim',
    },
    caption: {
      ru: '1 000 000 сум/мес · 10 000 000 сум/год',
      uz: 'Oyiga 1 000 000 so‘m · Yiliga 10 000 000 so‘m',
      de: '1.000.000 UZS/Monat · 10.000.000 UZS/Jahr',
    },
    location: { ru: 'Общежитие', uz: 'Yotoqxona', de: 'Wohnheim' },
  },
  {
    id: 'gal-09',
    category: 'dorm-events',
    imageUrl: CAMPUS_IMAGES.olympiadHall,
    title: {
      ru: 'Олимпиады и письменные экзамены',
      uz: 'Olimpiadalar va yozma imtihonlar',
      de: 'Wissenschaftsolympiaden & Prüfungen',
    },
    caption: {
      ru: 'Подготовка по математике и профильным предметам',
      uz: 'Matematika va ixtisoslik fanlaridan tayyorgarlik',
      de: 'Gezielte Vorbereitung auf Mathematik und Facholympiaden',
    },
    location: { ru: 'Экзаменационный зал', uz: 'Imtihon zali', de: 'Prüfungssaal' },
  },
  {
    id: 'gal-10',
    category: 'dorm-events',
    imageUrl: CAMPUS_IMAGES.graduation,
    title: {
      ru: 'Вручение дипломов гос. образца',
      uz: 'Davlat namunasidagi diplom topshirish',
      de: 'Feierliche Übergabe der Staatsdiplome',
    },
    caption: {
      ru: 'Выпускники 2-летней программы Topex Texnikum',
      uz: '2 yillik Topex Texnikum dasturi bitiruvchilari',
      de: 'Absolventen des 2-jährigen Vollzeitstudiums',
    },
    location: { ru: 'Выпуск', uz: 'Bitiruv', de: 'Abschluss' },
  },
];

export const DIRECTIONS: Direction[] = [
  {
    id: 'programming',
    slug: 'programming',
    code: '01',
    category: 'it-design',
    title: {
      ru: 'Программирование',
      uz: 'Dasturlash',
      de: 'Softwareentwicklung & IT',
    },
    summary: {
      ru: 'Алгоритмы, Python, веб-разработка, базы данных и архитектура клиент-серверных систем.',
      uz: 'Algoritmlar, Python, veb-dasturlash, ma’lumotlar bazalari va mijoz-server tizimlari.',
      de: 'Algorithmen, Python, Webentwicklung, Datenbanken und Client-Server-Systeme.',
    },
    outcome: {
      ru: '4 проекта в портфолио · Стажировка в IT',
      uz: 'Portfelda 4 ta loyiha · IT-amaliyot',
      de: '4 Praxisprojekte im Portfolio · IT-Praktikum',
    },
    duration: { ru: '2 года · Очно', uz: '2 yil · Kunduzgi', de: '2 Jahre · Präsenz' },
    examSubjects: {
      ru: 'Математика и родной язык (письменно)',
      uz: 'Matematika va ona tili (yozma)',
      de: 'Mathematik & Muttersprache (schriftlich)',
    },
    studyFormat: {
      ru: 'Очно с нуля в IT-лабораториях (узб/рус группы)',
      uz: 'IT-laboratoriyalarda noldan kunduzgi ta’lim (o‘zb/rus)',
      de: 'Vollzeit im IT-Labor von Grund auf (UZ/RU)',
    },
    modules: [
      { ru: 'Алгоритмы и программирование на Python', uz: 'Algoritmlar va Python dasturlash', de: 'Algorithmen & Python-Programmierung' },
      { ru: 'TypeScript, React и современный Frontend', uz: 'TypeScript, React va zamonaviy Frontend', de: 'TypeScript, React & modernes Frontend' },
      { ru: 'PostgreSQL, SQL и архитектура API', uz: 'PostgreSQL, SQL va API arxitekturasi', de: 'PostgreSQL, SQL & API-Architektur' },
      { ru: 'Олимпиадное программирование и Git', uz: 'Olimpiada dasturlashi va Git', de: 'Wettbewerbsprogrammierung & Git' },
    ],
    careerPaths: [
      { ru: 'Junior Python / Full-Stack разработчик', uz: 'Junior Python / Full-Stack dasturchi', de: 'Junior Python- / Full-Stack-Entwickler' },
      { ru: 'Поступление в технические вузы (TDTU, Школа 21)', uz: 'Texnik OTMlarga kirish (TDTU, School 21)', de: 'Übergang an technische Hochschulen (TDTU, School 21)' },
    ],
    image: CAMPUS_IMAGES.itLab,
  },
  {
    id: 'graphics-design',
    slug: 'computer-graphics-design',
    code: '02',
    category: 'it-design',
    title: {
      ru: 'Компьютерная графика и дизайн',
      uz: 'Kompyuter grafikasi va dizayn',
      de: 'Computergrafik & Design',
    },
    summary: {
      ru: '3D-моделирование, айдентика, UI-интерфейсы и коммерческий визуальный контент.',
      uz: '3D modellashtirish, brending, UI interfeyslar va tijorat vizual kontenti.',
      de: '3D-Modellierung, Markenidentität, UI-Design und visuelle Produktion.',
    },
    outcome: {
      ru: 'Дизайн-бук и 3D-кейсы · Работа в студиях',
      uz: 'Dizayn-buk va 3D keyslar · Studiyalarda ish',
      de: 'Design-Portfolio & 3D-Projekte · Agenturpraxis',
    },
    duration: { ru: '2 года · Очно', uz: '2 yil · Kunduzgi', de: '2 Jahre · Präsenz' },
    examSubjects: {
      ru: 'Математика и родной язык (письменно)',
      uz: 'Matematika va ona tili (yozma)',
      de: 'Mathematik & Muttersprache (schriftlich)',
    },
    studyFormat: {
      ru: 'Очно в дизайн-студии с графическими станциями',
      uz: 'Grafik stansiyalar bilan jihozlangan dizayn studiyasida kunduzgi ta’lim',
      de: 'Präsenzunterricht im ausgestatteten Designstudio',
    },
    modules: [
      { ru: 'Векторная графика и композиция', uz: 'Vektorli grafika va kompozitsiya', de: 'Vektorgrafik & visuelle Komposition' },
      { ru: 'UI/UX проектирование в Figma', uz: 'Figmada UI/UX loyihalash', de: 'UI/UX-Design mit Figma' },
      { ru: '3D-моделирование и визуализация в Blender', uz: 'Blenderda 3D modellashtirish va vizualizatsiya', de: '3D-Modellierung & Rendering in Blender' },
      { ru: 'Брендбук, упаковка и коммерческие заказы', uz: 'Brendbuk, qadoqlash va tijorat loyihalari', de: 'Brandbooks & kommerzielle Kundenprojekte' },
    ],
    careerPaths: [
      { ru: 'Графический и UI/UX дизайнер', uz: 'Grafik va UI/UX dizayner', de: 'Grafik- & UI/UX-Designer' },
      { ru: '3D-визуализатор и моушн-специалист', uz: '3D vizualizator va moushn mutaxassis', de: '3D-Artist & Motion Designer' },
    ],
    image: CAMPUS_IMAGES.designStudio,
  },
  {
    id: 'data-analytics',
    slug: 'digital-data-analyst',
    code: '03',
    category: 'it-design',
    title: {
      ru: 'Аналитик цифровых данных',
      uz: 'Raqamli ma’lumotlar tahlilchisi',
      de: 'Digital Data Analyst',
    },
    summary: {
      ru: 'SQL, BI-дашборды, очистка данных и автоматизация бизнес-отчётности.',
      uz: 'SQL, BI-dashbordlar, ma’lumotlarni qayta ishlash va biznes hisobotlari.',
      de: 'SQL, BI-Dashboards, Datenbereinigung und automatisiertes Reporting.',
    },
    outcome: {
      ru: 'Кейсы на реальных данных · Финтех и ритейл',
      uz: 'Real ma’lumotlarda keyslar · Fintex va savdo',
      de: 'Reale Datensätze · Fintech & Einzelhandel',
    },
    duration: { ru: '2 года · Очно', uz: '2 yil · Kunduzgi', de: '2 Jahre · Präsenz' },
    examSubjects: {
      ru: 'Математика и родной язык (письменно)',
      uz: 'Matematika va ona tili (yozma)',
      de: 'Mathematik & Muttersprache (schriftlich)',
    },
    studyFormat: {
      ru: 'Очные практикумы на реальных бизнес-таблицах',
      uz: 'Real biznes jadvallari asosida kunduzgi amaliyot',
      de: 'Präsenzseminare mit echten Business-Datensätzen',
    },
    modules: [
      { ru: 'Продвинутый Excel и моделирование KPI', uz: 'Kengaytirilgan Excel va KPI modellashtirish', de: 'Fortgeschrittenes Excel & KPI-Modellierung' },
      { ru: 'SQL-запросы и витрины данных', uz: 'SQL so‘rovlar va ma’lumotlar bazasi', de: 'SQL-Abfragen & Datenbankstrukturen' },
      { ru: 'Визуализация в Power BI и Python (Pandas)', uz: 'Power BI va Python (Pandas) da vizualizatsiya', de: 'Power BI & Python (Pandas)' },
      { ru: 'Аналитика воронок продаж и отчётность', uz: 'Savdo voronkasi tahlili va hisobotlar', de: 'Vertriebsanalysen & Management-Reporting' },
    ],
    careerPaths: [
      { ru: 'Junior BI-аналитик / Data-аналитик', uz: 'Junior BI-tahlilchi / Data-tahlilchi', de: 'Junior BI- / Datenanalyst' },
      { ru: 'Бизнес-аналитик в банках и ритейле', uz: 'Bank va savdo tarmoqlarida biznes-tahlilchi', de: 'Business-Analyst in Banken & Handel' },
    ],
    image: CAMPUS_IMAGES.libraryStudy,
  },
  {
    id: 'marketing-agro',
    slug: 'marketing-agribusiness',
    code: '04',
    category: 'business-hospitality',
    title: {
      ru: 'Маркетинг и агробизнес',
      uz: 'Marketing va agrobiznes',
      de: 'Marketing & Agribusiness',
    },
    summary: {
      ru: 'Цифровой маркетинг, юнит-экономика и управление цепочками поставок в АПК.',
      uz: 'Raqamli marketing, unit-iqtisodiyot va agrar sektorda ta’minot boshqaruvi.',
      de: 'Digitales Marketing, Unit Economics und Lieferketten im Agrarsektor.',
    },
    outcome: {
      ru: 'Рекламные запуски · Агропредприятия',
      uz: 'Reklama kampaniyalari · Agrokorxonalar',
      de: 'Live-Kampagnen · Agrar- & Handelsunternehmen',
    },
    duration: { ru: '2 года · Очно', uz: '2 yil · Kunduzgi', de: '2 Jahre · Präsenz' },
    examSubjects: {
      ru: 'Математика и родной язык (письменно)',
      uz: 'Matematika va ona tili (yozma)',
      de: 'Mathematik & Muttersprache (schriftlich)',
    },
    studyFormat: {
      ru: 'Очная проектная работа и выезды к партнёрам',
      uz: 'Kunduzgi loyiha ishlari va hamkor korxonalarga tashriflar',
      de: 'Praxisprojekte und Betriebsbesuche bei Partnern',
    },
    modules: [
      { ru: 'Основы маркетинга, анализ рынка и ЦА', uz: 'Marketing asoslari va bozor tahlili', de: 'Marketinggrundlagen & Marktanalyse' },
      { ru: 'Экономика агробизнеса и логистика', uz: 'Agrobiznes iqtisodiyoti va logistika', de: 'Agrarökonomie & Supply-Chain-Logistik' },
      { ru: 'Цифровая реклама и экспортный сбыт', uz: 'Raqamli reklama va eksport savdosi', de: 'Performance-Marketing & Exportvertrieb' },
      { ru: 'Финансовое планирование малого бизнеса', uz: 'Kichik biznes moliyaviy rejasi', de: 'Finanzplanung für KMU' },
    ],
    careerPaths: [
      { ru: 'Специалист по маркетингу и продажам', uz: 'Marketing va savdo mutaxassisi', de: 'Marketing- & Vertriebsspezialist' },
      { ru: 'Координатор коммерции в агросекторе', uz: 'Agrar sektorda tijorat koordinatori', de: 'Vertriebskoordinator im Agribusiness' },
    ],
    image: CAMPUS_IMAGES.olympiadHall,
  },
  {
    id: 'banking',
    slug: 'banking',
    code: '05',
    category: 'business-hospitality',
    title: {
      ru: 'Банковское дело',
      uz: 'Bank ishi',
      de: 'Bankwesen & Finanzen',
    },
    summary: {
      ru: 'Финансовый учёт, кредитный скоринг, кассовые операции и банковский сервис.',
      uz: 'Moliyaviy hisob, kredit skoringi, kassa operatsiyalari va bank xizmatlari.',
      de: 'Finanzbuchhaltung, Kreditprüfung, Zahlungsverkehr und Kundenberatung.',
    },
    outcome: {
      ru: 'База для профильных вузов и банков',
      uz: 'Sohaviy OTM va banklar uchun tayyorlov',
      de: 'Direkteinstieg in Banken & Finanzstudium',
    },
    duration: { ru: '2 года · Очно', uz: '2 yil · Kunduzgi', de: '2 Jahre · Präsenz' },
    examSubjects: {
      ru: 'Математика и родной язык (письменно)',
      uz: 'Matematika va ona tili (yozma)',
      de: 'Mathematik & Muttersprache (schriftlich)',
    },
    studyFormat: {
      ru: 'Очно с усиленной математикой и учётом',
      uz: 'Kuchaytirilgan matematika va buxgalteriya bilan kunduzgi ta’lim',
      de: 'Präsenzunterricht mit Schwerpunkt Mathematik & Rechnungswesen',
    },
    modules: [
      { ru: 'Финансовый и управленческий учёт', uz: 'Moliyaviy va boshqaruv hisobi', de: 'Finanz- und Managementbuchhaltung' },
      { ru: 'Операции коммерческого банка и комплаенс', uz: 'Tijorat banki operatsiyalari va komplayens', de: 'Bankgeschäfte & Compliance' },
      { ru: 'Кредитный анализ и риски заёмщика', uz: 'Kredit tahlili va qarz oluvchi risklari', de: 'Kreditanalyse & Risikomanagement' },
      { ru: 'Цифровые платёжные системы', uz: 'Raqamli to‘lov tizimlari', de: 'Digitale Zahlungssysteme' },
    ],
    careerPaths: [
      { ru: 'Специалист по банковским операциям', uz: 'Bank operatsiyalari mutaxassisi', de: 'Bankkaufmann / Operations-Spezialist' },
      { ru: 'Кредитный менеджер или студент фин. вуза', uz: 'Kredit menejeri yoki moliya OTM talabasi', de: 'Kreditberater oder Finanzstudium' },
    ],
    image: CAMPUS_IMAGES.hero,
  },
  {
    id: 'hotel-management',
    slug: 'hotel-management',
    code: '06',
    category: 'business-hospitality',
    title: {
      ru: 'Управление отелем',
      uz: 'Mehmonxona boshqaruvi',
      de: 'Hotel- & Tourismusmanagement',
    },
    summary: {
      ru: 'Операционный менеджмент отелей, туризм и стандарты гостеприимства 5★.',
      uz: 'Mehmonxona operatsion menejmenti, turizm va 5★ xizmat ko‘rsatish standartlari.',
      de: 'Operatives Hotelmanagement, Tourismus und 5-Sterne-Servicestandards.',
    },
    outcome: {
      ru: 'Практика в Hilton и Bentley Tashkent',
      uz: 'Hilton va Bentley Tashkent mehmonxonalarida amaliyot',
      de: 'Praktika bei Hilton & Bentley Tashkent',
    },
    duration: { ru: '2 года · Очно', uz: '2 yil · Kunduzgi', de: '2 Jahre · Präsenz' },
    examSubjects: {
      ru: 'Математика и родной язык (письменно)',
      uz: 'Matematika va ona tili (yozma)',
      de: 'Mathematik & Muttersprache (schriftlich)',
    },
    studyFormat: {
      ru: 'Очная теория + стажировки в 5★ отелях Ташкента',
      uz: 'Kunduzgi nazariya + Toshkentdagi 5★ mehmonxonalarda amaliyot',
      de: 'Theorie am Campus + Praktika in Taschkenter 5-Sterne-Hotels',
    },
    modules: [
      { ru: 'Служба приёма и размещения (Front Office)', uz: 'Qabul va joylashtirish xizmati (Front Office)', de: 'Front Office & Gästebetreuung' },
      { ru: 'Управление номерным фондом и F&B сервис', uz: 'Xonalar fondi va F&B xizmati boshqaruvi', de: 'Housekeeping & F&B-Service' },
      { ru: 'Бронирование, PMS-системы и доходы', uz: 'Bronlash, PMS tizimlari va daromad boshqaruvi', de: 'Buchungssysteme (PMS) & Revenue' },
      { ru: 'Деловые коммуникации и иностранные языки', uz: 'Ishbilarmonlik muloqoti va xorijiy tillar', de: 'Business-Kommunikation & Fremdsprachen' },
    ],
    careerPaths: [
      { ru: 'Администратор и координатор отеля 4–5★', uz: '4–5★ mehmonxona administratori va koordinatori', de: 'Hotel-Administrator / Guest Relations (4–5★)' },
      { ru: 'Международная карьера (KHGA / Германия)', uz: 'Xalqaro karyera (KHGA / Germaniya)', de: 'Internationale Karriere (KHGA / Deutschland)' },
    ],
    image: CAMPUS_IMAGES.hotelPractice,
  },
  {
    id: 'lab-analyst',
    slug: 'lab-analyst',
    code: '07',
    category: 'lab-bio',
    title: {
      ru: 'Лаборант-аналитик',
      uz: 'Laborant-tahlilchi',
      de: 'Chemielaborant & Analytik',
    },
    summary: {
      ru: 'Химические и инструментальные методы анализа, контроль качества и протоколы.',
      uz: 'Kimyoviy va instrumental tahlil, sifat nazorati va laboratoriya protokollari.',
      de: 'Chemische und instrumentelle Analysemethoden, Qualitätskontrolle und Protokolle.',
    },
    outcome: {
      ru: 'Лабораторная практика · Партнёрство с РХТУ',
      uz: 'Laboratoriya amaliyoti · RXTU bilan hamkorlik',
      de: 'Laborpraxis · Kooperation mit der RKTU',
    },
    duration: { ru: '2 года · Очно', uz: '2 yil · Kunduzgi', de: '2 Jahre · Präsenz' },
    examSubjects: {
      ru: 'Математика и родной язык (письменно)',
      uz: 'Matematika va ona tili (yozma)',
      de: 'Mathematik & Muttersprache (schriftlich)',
    },
    studyFormat: {
      ru: 'Очно в химико-аналитической лаборатории Topex',
      uz: 'Topex kimyoviy-tahlil laboratoriyasida kunduzgi mashg‘ulotlar',
      de: 'Präsenzunterricht im chemisch-analytischen Labor',
    },
    modules: [
      { ru: 'Аналитическая химия и титриметрия', uz: 'Analitik kimyo va titrimetriya', de: 'Analytische Chemie & Titration' },
      { ru: 'Спектрофотометрия и инструментальный контроль', uz: 'Spektrofotometriya va instrumental nazorat', de: 'Spektrofotometrie & Instrumentelle Analytik' },
      { ru: 'Стандарты биобезопасности и ГОСТ/ISO', uz: 'Bio xavfsizlik va GOST/ISO standartlari', de: 'Laborsicherheit & ISO-Qualitätsstandards' },
      { ru: 'Подготовка проб и ведение журналов', uz: 'Namuna tayyorlash va hisob yuritish', de: 'Probenvorbereitung & Labordokumentation' },
    ],
    careerPaths: [
      { ru: 'Лаборант контроля качества на производстве', uz: 'Ishlab chiqarishda sifat nazorati laboranti', de: 'Qualitätskontroll-Laborant in der Industrie' },
      { ru: 'Ассистент исследовательских центров (РХТУ)', uz: 'Ilmiy markazlar assistenti (RXTU)', de: 'Laborassistent in Forschungszentren' },
    ],
    image: CAMPUS_IMAGES.chemLab,
  },
  {
    id: 'medicinal-plants',
    slug: 'medicinal-plants-lab',
    code: '08',
    category: 'lab-bio',
    title: {
      ru: 'Лаборант лекарственных растений',
      uz: 'Dorivor o‘simliklar laboranti',
      de: 'Laborant für Heilpflanzen & Phytochemie',
    },
    summary: {
      ru: 'Выращивание, экстракция и фитохимическая экспертиза лекарственного сырья.',
      uz: 'Dorivor o‘simliklarni yetishtirish, ekstraksiya va fitokimyoviy ekspertiza.',
      de: 'Anbau, Extraktion und phytochemische Prüfung pflanzlicher Rohstoffe.',
    },
    outcome: {
      ru: 'Фармацевтические и агробио-лаборатории',
      uz: 'Farmatsevtika va agrobio-laboratoriyalar',
      de: 'Pharma- & Agrobiologie-Labore',
    },
    duration: { ru: '2 года · Очно', uz: '2 yil · Kunduzgi', de: '2 Jahre · Präsenz' },
    examSubjects: {
      ru: 'Математика и родной язык (письменно)',
      uz: 'Matematika va ona tili (yozma)',
      de: 'Mathematik & Muttersprache (schriftlich)',
    },
    studyFormat: {
      ru: 'Очная ботаническая и фитохимическая практика',
      uz: 'Kunduzgi botanika va fitokimyo amaliyoti',
      de: 'Präsenzpraxis in Botanik und Phytochemie',
    },
    modules: [
      { ru: 'Ботаника и фармакогнозия лекарственных культур', uz: 'Dorivor o‘simliklar botanikasi va farmakognoziya', de: 'Botanik & Pharmakognosie der Heilpflanzen' },
      { ru: 'Сушка, хранение и экстракция сырья', uz: 'Xomashyoni quritish, saqlash va ekstraksiya', de: 'Trocknung, Lagerung & Wirkstoffextraktion' },
      { ru: 'Микроскопия и проверка чистоты экстрактов', uz: 'Mikroskopiya va ekstrakt tozaligini tekshirish', de: 'Mikroskopie & Reinheitsprüfung' },
      { ru: 'Агробиотехнологии и сертификация', uz: 'Agrobiotexnologiya va sertifikatlash', de: 'Agrobiotechnologie & Zertifizierung' },
    ],
    careerPaths: [
      { ru: 'Техник-лаборант фармацевтической компании', uz: 'Farmatsevtika kompaniyasi laborant-texnigi', de: 'Labortechniker in Pharmaunternehmen' },
      { ru: 'Специалист фитоконтроля и агробиолабораторий', uz: 'Fitonazorat va agrobiolaboratoriya mutaxassisi', de: 'Spezialist für Phytokontrolle' },
    ],
    image: CAMPUS_IMAGES.chemLab,
  },
];

export const DEFAULT_TEACHERS: TeacherProfile[] = [
  {
    id: 'starter-it-azimov',
    fullName: 'Шерзод Азимов',
    roleTitle: 'Старший преподаватель программирования и алгоритмов',
    directionId: 'programming',
    experienceYears: 9,
    teachingLanguage: 'ru-uz',
    bio: 'Практикующий backend-архитектор и наставник олимпиадных групп. Готовит студентов к коммерческой разработке на Python/SQL и техническим олимпиадам.',
    photoUrl: '',
    diplomaTitle: 'Магистр информатики (TDTU) · Сертификат наставника IT',
    diplomaUrl: 'https://topextexnikum.uz/assets/license/license-main.jpg',
    displayOrder: 1,
    published: true,
    authorUid: 'system',
    authorEmail: 'system',
    createdAtMs: 1735689600000,
    updatedAtMs: 1735689600000,
  },
  {
    id: 'starter-chem-karimova',
    fullName: 'Гульнора Каримова',
    roleTitle: 'Руководитель аналитической и фитохимической лаборатории',
    directionId: 'lab-analyst',
    experienceYears: 14,
    teachingLanguage: 'ru-uz',
    bio: 'Специалист по инструментальному химическому анализу и контролю качества лекарственного сырья. Курирует лабораторную практику в партнёрстве с РХТУ.',
    photoUrl: '',
    diplomaTitle: 'Кандидат химических наук · Повышение квалификации РХТУ',
    diplomaUrl: 'https://topextexnikum.uz/assets/license/license-directions.jpg',
    displayOrder: 2,
    published: true,
    authorUid: 'system',
    authorEmail: 'system',
    createdAtMs: 1735689600000,
    updatedAtMs: 1735689600000,
  },
  {
    id: 'starter-design-nazarov',
    fullName: 'Тимур Назаров',
    roleTitle: 'Ведущий преподаватель 3D-графики и UI-дизайна',
    directionId: 'graphics-design',
    experienceYears: 7,
    teachingLanguage: 'ru-uz',
    bio: 'Арт-директор с опытом создания коммерческих брендбуков и 3D-визуализаций. Помогает каждому студенту собрать 4 законченных кейса за 2 года.',
    photoUrl: '',
    diplomaTitle: 'Диплом промышленного и цифрового дизайна · Сертификат UX',
    diplomaUrl: 'https://topextexnikum.uz/assets/license/license-directions-2.jpg',
    displayOrder: 3,
    published: true,
    authorUid: 'system',
    authorEmail: 'system',
    createdAtMs: 1735689600000,
    updatedAtMs: 1735689600000,
  },
  {
    id: 'starter-german-weber',
    fullName: 'Анна Вебер',
    roleTitle: 'Координатор программы «Германский техникум» и telc',
    directionId: 'hotel-management',
    experienceYears: 11,
    teachingLanguage: 'de',
    bio: 'Методист международных образовательных стандартов в кампусе Юнусабад (Богишамол, 276). Координирует экзаменационную подготовку telc и стажировки.',
    photoUrl: '',
    diplomaTitle: 'Zertifizierte telc-Prüferin & DaF-Lehrkraft (Deutschland)',
    diplomaUrl: 'https://topextexnikum.uz/assets/license/license-directions-3.jpg',
    displayOrder: 4,
    published: true,
    authorUid: 'system',
    authorEmail: 'system',
    createdAtMs: 1735689600000,
    updatedAtMs: 1735689600000,
  },
];

export const LICENSE_DOCUMENTS: LicenseDocument[] = [
  {
    id: 'main',
    title: {
      ru: 'Основная государственная лицензия',
      uz: 'Asosiy davlat litsenziyasi',
      de: 'Staatliche Hauptlizenz (Usbekistan)',
    },
    url: 'https://topextexnikum.uz/assets/license/license-main.jpg',
  },
  {
    id: 'dir-1',
    title: {
      ru: 'Приложение №1 — Перечень направлений',
      uz: '1-ilova — Yo‘nalishlar ro‘yxati',
      de: 'Anhang 1 — Zugelassene Fachrichtungen',
    },
    url: 'https://topextexnikum.uz/assets/license/license-directions.jpg',
  },
  {
    id: 'dir-2',
    title: {
      ru: 'Приложение №2 — Перечень направлений',
      uz: '2-ilova — Yo‘nalishlar ro‘yxati',
      de: 'Anhang 2 — Zugelassene Fachrichtungen',
    },
    url: 'https://topextexnikum.uz/assets/license/license-directions-2.jpg',
  },
  {
    id: 'dir-3',
    title: {
      ru: 'Приложение №3 — Перечень направлений',
      uz: '3-ilova — Yo‘nalishlar ro‘yxati',
      de: 'Anhang 3 — Zugelassene Fachrichtungen',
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
      de: 'Chilonzor (Hauptcampus)',
    },
    district: { ru: 'Чиланзарский район', uz: 'Chilonzor tumani', de: 'Bezirk Chilonzor' },
    address: "Toshkent shahri, Chilonzor tumani, Xalqlar Do‘stligi MFY, Cho‘ponota ko‘chasi, 39-uy",
    coordinatesDms: `41°17'00.7"N 69°12'37.9"E`,
    lat: 41.283528,
    lng: 69.210528,
    schedule: 'Du–Sha: 08:00 – 18:00',
    note: {
      ru: 'Головной кампус с 2022 года: приёмная комиссия, основные лаборатории и учебные классы.',
      uz: '2022-yildan bosh kampus: qabul komissiyasi, asosiy laboratoriyalar va o‘quv xonalari.',
      de: 'Hauptstandort seit 2022: Aufnahmebüro, Kernlabore und Unterrichtsräume.',
    },
  },
  {
    id: 'sergeli',
    name: { ru: 'Сергели', uz: 'Sergeli', de: 'Sergeli' },
    district: { ru: 'Сергелийский район', uz: 'Sergeli tumani', de: 'Bezirk Sergeli' },
    address: 'Сиргали-3, улица Янги Сиргали йули, 49',
    altAddress: "Sirg'ali-3, Yangi Sirg'ali yo'li ko'chasi, 49-uy",
    coordinatesDms: `41°12'41.3"N 69°13'51.6"E`,
    lat: 41.211472,
    lng: 69.231,
    schedule: 'Du–Sha: 08:00 – 18:00',
    note: {
      ru: 'Очный кампус в Сергели-3 для быстрого доступа из южных районов Ташкента.',
      uz: 'Toshkentning janubiy tumanlari uchun Sergeli-3 da joylashgan kunduzgi kampus.',
      de: 'Präsenzcampus in Sergeli-3 für den Süden Taschkents.',
    },
  },
  {
    id: 'yunusobod',
    name: {
      ru: 'Юнусабад (Богишамол)',
      uz: 'Yunusobod (Bog‘ishamol)',
      de: 'Yunusabad (Bogishamol)',
    },
    district: { ru: 'Юнусабадский район', uz: 'Yunusobod tumani', de: 'Bezirk Yunusabad' },
    address: 'Юнусабадский район, ул. Богишамол, 276',
    altAddress: "Yunusobod tumani, Bog'ishamol ko'chasi, 276-uy",
    coordinatesDms: `41°21'03.3"N 69°19'40.6"E`,
    lat: 41.350917,
    lng: 69.327944,
    schedule: 'Du–Sha: 08:00 – 18:00',
    note: {
      ru: 'Северный кампус на улице Богишамол, 276 рядом с ключевыми транспортными развязками.',
      uz: 'Bog‘ishamol ko‘chasi, 276-uyda joylashgan shimoliy kampus.',
      de: 'Nordcampus in der Bogishamol-Straße 276 mit direkter Verkehrsanbindung.',
    },
  },
  {
    id: 'german',
    isPriority: true,
    name: {
      ru: 'Германский техникум (Юнусабад)',
      uz: 'Germaniya texnikumi (Yunusobod)',
      de: 'Deutsches Technikum (Yunusabad)',
    },
    district: {
      ru: 'Юнусабад · ул. Богишамол, 276',
      uz: 'Yunusobod · Bog‘ishamol, 276',
      de: 'Yunusabad · Bogishamol-Str. 276',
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
      de: 'Prioritätsprogramm am Campus Yunusabad (Bogishamol 276) nach Standards von THD Deggendorf, Bildungswerk, Klara Oppenheimer Schule, BFS, vhs und telc.',
    },
  },
];

export const OUTCOMES_PATHWAYS: OutcomePathway[] = [
  {
    id: 'after-9-11',
    badge: { ru: '9 и 11 классы', uz: '9 va 11-sinflar', de: 'Klasse 9 & 11' },
    title: {
      ru: 'Государственный диплом вместо потери 2 лет',
      uz: '2 yilni yo‘qotmasdan davlat diplomi',
      de: 'Staatliches Diplom in 2 Jahren Vollzeit',
    },
    description: {
      ru: 'За 2 года очного обучения ученик осваивает прикладную профессию с нуля и получает документ государственного образца.',
      uz: '2 yillik kunduzgi ta’lim davomida o‘quvchi kasbni noldan egallaydi va davlat namunasidagi diplom oladi.',
      de: 'In zwei Präsenzjahren erlernen Schülerinnen und Schüler einen Beruf von Grund auf und schließen mit einem staatlichen Diplom ab.',
    },
    highlights: [
      {
        ru: 'Полноценное портфолио и стажировки',
        uz: 'Real portfel va amaliyot',
        de: 'Praxisportfolio & Betriebspraktika',
      },
      {
        ru: 'Узбекский или русский язык на выбор',
        uz: 'O‘zbek yoki rus tili tanlovi',
        de: 'Unterrichtssprache Usbekisch oder Russisch',
      },
    ],
  },
  {
    id: 'olympiads-uni',
    badge: { ru: 'Олимпиады и вузы', uz: 'Olimpiada va OTM', de: 'Olympiaden & Studium' },
    title: {
      ru: 'Готовность к олимпиадам и поступлению в вузы',
      uz: 'Olimpiadalar va OTMlarga tayyorgarlik',
      de: 'Vorbereitung auf Olympiaden & Hochschulen',
    },
    description: {
      ru: '50+ преподавателей-практиков усиливают математику, языки и профильные дисциплины без переплаты отдельным репетиторам.',
      uz: '50 dan ortiq amaliyotchi o‘qituvchilar alohida repetitorlarsiz matematika va ixtisoslik fanlarini kuchaytiradi.',
      de: 'Über 50 Dozentinnen und Dozenten stärken Mathematik, Fachpraxis und Sprachen ohne zusätzliche Nachhilfekosten.',
    },
    highlights: [
      {
        ru: 'Поддержка партнёрских вузов (TDTU, РХТУ)',
        uz: 'Hamkor OTMlar (TDTU, RXTU)',
        de: 'Hochschulbrücken (TDTU, RKTU, THD)',
      },
      {
        ru: 'Индивидуальный контроль успеваемости',
        uz: 'O‘zlashtirishning shaxsiy nazorati',
        de: 'Regelmäßige Lernstandskontrolle',
      },
    ],
  },
  {
    id: 'german-career',
    badge: { ru: 'Юнусабад · Богишамол', uz: 'Yunusobod · Bog‘ishamol', de: 'Yunusabad · Bogishamol' },
    title: {
      ru: 'Германский техникум и выход на международный рынок',
      uz: 'Germaniya texnikumi va xalqaro karyera',
      de: 'Vorsprung durch das Deutsche Technikum',
    },
    description: {
      ru: 'Специализированная программа на Юнусабаде (Богишамол, 276) с фокусом на немецкие стандарты профессии и сертификацию telc.',
      uz: 'Yunusobod (Bog‘ishamol, 276) filialida nemis standartlari va telc sertifikatlashga yo‘naltirilgan maxsus dastur.',
      de: 'Schwerpunktprogramm in Yunusabad (Bogishamol 276) nach deutschen Berufsbildungsstandards inklusive telc-Prüfungsvorbereitung.',
    },
    highlights: [
      {
        ru: 'Партнёры: THD, Bildungswerk, vhs, BFS',
        uz: 'Hamkorlar: THD, Bildungswerk, vhs, BFS',
        de: 'Partner: THD, Bildungswerk, vhs, BFS',
      },
      {
        ru: 'Стажировки в Hilton, Bentley, Школе 21',
        uz: 'Hilton, Bentley, School 21 amaliyotlari',
        de: 'Praktika bei Hilton, Bentley & School 21',
      },
    ],
  },
];

export const STUDY_ROADMAP: RoadmapStep[] = [
  {
    step: '01',
    period: { ru: 'День 1', uz: '1-kun', de: 'Tag 1' },
    title: {
      ru: 'Заявка и вступительный экзамен',
      uz: 'Ariza va kirish imtihoni',
      de: 'Bewerbung & Aufnahmeprüfung',
    },
    detail: {
      ru: 'Письменное тестирование по математике и родному языку на узбекском или русском.',
      uz: 'O‘zbek yoki rus tilida matematika va ona tilidan yozma imtihon.',
      de: 'Schriftlicher Test in Mathematik und Muttersprache (Usbekisch oder Russisch).',
    },
  },
  {
    step: '02',
    period: { ru: 'До 3 раб. дней', uz: '3 ish kunigacha', de: 'Max. 3 Werktage' },
    title: {
      ru: 'Результаты, договор и гранты',
      uz: 'Natija, shartnoma va grantlar',
      de: 'Ergebnisse, Vertrag & Stipendien',
    },
    detail: {
      ru: 'Сообщение баллов по телефону, учёт грантов и подписание договора.',
      uz: 'Ballar telefon orqali xabar qilinadi, grantlar hisobga olinadi.',
      de: 'Telefonische Rückmeldung innerhalb von 3 Werktagen, direkte Anrechnung von Stipendien.',
    },
  },
  {
    step: '03',
    period: { ru: '1-й курс', uz: '1-kurs', de: '1. Studienjahr' },
    title: {
      ru: 'База профессии и переводной экзамен',
      uz: 'Kasb asosi va o‘tish imtihoni',
      de: 'Grundlagen & Versetzungsprüfung',
    },
    detail: {
      ru: 'Очная теория + практика в лабораториях. Переход на 2-й курс — по письменному экзамену.',
      uz: 'Kunduzgi nazariya va laboratoriya. 2-kursga o‘tish yozma imtihon orqali.',
      de: 'Präsenztheorie und Laborpraxis; schriftliche Prüfung für den Übergang ins 2. Jahr.',
    },
  },
  {
    step: '04',
    period: { ru: '2-й курс · Финал', uz: '2-kurs · Yakun', de: '2. Studienjahr · Abschluss' },
    title: {
      ru: 'Стажировка и диплом гос. образца',
      uz: 'Amaliyot va davlat diplomi',
      de: 'Praktikum & Staatliches Diplom',
    },
    detail: {
      ru: 'Проектная практика у партнёров, итоговая аттестация и выдача государственного диплома.',
      uz: 'Hamkorlarda amaliyot, yakuniy attestatsiya va davlat diplomi.',
      de: 'Praxisphase bei Partnerunternehmen, Abschlussprüfung und staatliches Diplom.',
    },
  },
];

export const ADMISSION_STEPS = [
  {
    step: '01',
    title: { ru: 'Подача заявки', uz: 'Ariza topshirish', de: 'Bewerbung einreichen' },
    description: {
      ru: 'Онлайн за 1 минуту или в приёмной комиссии (заявки открыты круглый год, пик набора — май–сентябрь).',
      uz: '1 daqiqada onlayn yoki qabul komissiyasida (arizalar yil davomida, asosiy qabul — may–sentabr).',
      de: 'Online in 1 Minute oder vor Ort (Bewerbung ganzjährig, Hauptaufnahme Mai–September).',
    },
  },
  {
    step: '02',
    title: { ru: 'Вступительный экзамен', uz: 'Kirish imtihoni', de: 'Aufnahmeprüfung' },
    description: {
      ru: 'Математика и родной язык в письменном формате на узбекском или русском языке.',
      uz: 'Matematika va ona tili fanlaridan o‘zbek yoki rus tilida yozma imtihon.',
      de: 'Schriftliche Prüfung in Mathematik und Muttersprache (Usbekisch oder Russisch).',
    },
  },
  {
    step: '03',
    title: { ru: 'Результаты за 3 дня', uz: '3 ish kunida natija', de: 'Ergebnisse in 3 Tagen' },
    description: {
      ru: 'Проверка работ и уведомление абитуриента по телефону в течение 3 рабочих дней.',
      uz: 'Ishlar tekshiriladi va 3 ish kuni ichida telefon orqali xabar beriladi.',
      de: 'Auswertung und telefonische Benachrichtigung innerhalb von 3 Werktagen.',
    },
  },
  {
    step: '04',
    title: { ru: 'Договор и грант', uz: 'Shartnoma va grant', de: 'Vertrag & Stipendium' },
    description: {
      ru: 'Подписание договора на 2 года обучения. При наличии гранта скидка фиксируется сразу.',
      uz: '2 yillik shartnoma imzolanadi. Grant mavjud bo‘lsa darhol hisobga olinadi.',
      de: 'Abschluss des 2-Jahres-Vertrags inklusive sofortiger Anrechnung etwaiger Stipendien.',
    },
  },
];

export const OBJECTIONS_MATRIX: ObjectionCard[] = [
  {
    id: 'legitimacy',
    concern: {
      ru: '«Частный техникум — точно ли диплом признаётся?»',
      uz: '«Xususiy texnikum diplomi rasman tan olinadimi?»',
      de: '„Wird der Abschluss eines privaten Technikums staatlich anerkannt?“',
    },
    proof: {
      ru: 'Государственная лицензия подтверждена на все 8 направлений (4 официальных скана открыты на сайте). Выпускники получают диплом государственного образца.',
      uz: 'Barcha 8 ta yo‘nalish uchun davlat litsenziyasi tasdiqlangan (saytda 4 ta skan mavjud). Bitiruvchilar davlat namunasidagi diplom oladi.',
      de: 'Die staatliche Lizenz deckt alle 8 Fachrichtungen ab (4 offizielle Scans sind auf der Website einsehbar). Absolventen erhalten ein staatliches Diplom.',
    },
    metric: {
      ru: '8 / 8 направлений с лицензией',
      uz: '8 / 8 litsenziyalangan yo‘nalish',
      de: '8 / 8 staatlich lizenziert',
    },
  },
  {
    id: 'value',
    concern: {
      ru: '«Дорого по сравнению с обычной школой и репетиторами»',
      uz: '«Maktab va repetitorlarga nisbatan qimmat emasmi?»',
      de: '„Wie stehen die Studiengebühren im Vergleich zu Schule und Nachhilfe?“',
    },
    proof: {
      ru: '2 500 000 сум/мес или 20 000 000 сум/год (экономия 5 млн при оплате за год). Сюда уже входят профильная практика, 50+ педагогов, подготовка к олимпиадам и гранты.',
      uz: 'Oyiga 2 500 000 so‘m yoki yiliga 20 000 000 so‘m. Bunga amaliyot, 50+ o‘qituvchi, olimpiadalarga tayyorgarlik va grant imkoniyati kiradi.',
      de: '2.500.000 UZS/Monat oder 20.000.000 UZS/Jahr. Darin enthalten sind Laborpraxis, 50+ Lehrkräfte, Olympiadenvorbereitung und Leistungsstipendien.',
    },
    metric: {
      ru: '20 млн сум / год · Есть гранты',
      uz: '20 mln so‘m / yil · Grantlar bor',
      de: '20 Mio. UZS / Jahr · Stipendien',
    },
  },
  {
    id: 'distance-dorm',
    concern: {
      ru: '«Далеко ездить или студент из другого региона»',
      uz: '«Yo‘l uzoq bo‘lsa yoki viloyatdan kelsak-chi?»',
      de: '„Was gilt bei weiter Anfahrt oder für Studierende aus anderen Regionen?“',
    },
    proof: {
      ru: '4 локации в Ташкенте: головной филиал на Чиланзаре, Сергели, Юнусабад (Богишамол, 276) и Германский техникум на Юнусабаде. Для иногородних — общежитие за 1 млн сум/мес.',
      uz: 'Toshkentda 4 ta manzil: Chilonzor bosh filiali, Sergeli, Yunusobod (Bog‘ishamol, 276) va Germaniya texnikumi. Yotoqxona oyiga 1 mln so‘m.',
      de: '4 Standorte in Taschkent (Chilonzor, Sergeli, Yunusabad und Deutsches Technikum) sowie ein Studentenwohnheim für 1 Mio. UZS/Monat.',
    },
    metric: {
      ru: '4 филиала · Общежитие 1 млн/мес',
      uz: '4 filial · Yotoqxona 1 mln/oy',
      de: '4 Standorte · Wohnheim 1 Mio./Monat',
    },
  },
  {
    id: 'exams-anxiety',
    concern: {
      ru: '«Ребёнок переживает, что не сдаст вступительный экзамен»',
      uz: '«Bola kirish imtihonidan o‘ta olmasligidan qo‘rqsa-chi?»',
      de: '„Was ist, wenn Bewerber Sorge vor der Aufnahmeprüfung haben?“',
    },
    proof: {
      ru: 'Письменный экзамен только по базовой математике и родному языку на узбекском или русском языке. Результаты объявляются за 3 рабочих дня; обучение строится с нуля.',
      uz: 'Imtihon faqat matematika va ona tilidan o‘zbek yoki rus tilida yozma o‘tadi. Natijalar 3 ish kunida chiqadi; o‘qish noldan olib boriladi.',
      de: 'Geprüft werden nur Grundlagen in Mathematik und Muttersprache (Usbekisch oder Russisch); Ergebnisse liegen in 3 Werktagen vor, der Unterricht startet bei null.',
    },
    metric: { ru: 'Ответ за 3 рабочих дня', uz: '3 ish kunida natija', de: 'Ergebnis in 3 Werktagen' },
  },
  {
    id: 'career-language',
    concern: {
      ru: '«Будет ли реальная практика, вуз и удобный язык?»',
      uz: '«Real amaliyot, OTMga kirish va til tanlovi bormi?»',
      de: '„Gibt es echte Praxispartner, Hochschulwege und Unterrichtssprachen nach Wahl?“',
    },
    proof: {
      ru: '19 партнёров (Hilton, Bentley, Школа 21, РХТУ, TDTU, THD Deggendorf и др.), 50+ преподавателей-практиков и полноценные группы на узбекском и русском языках.',
      uz: '19 ta hamkor (Hilton, Bentley, School 21, RXTU, TDTU, THD Deggendorf), 50+ amaliyotchi ustozlar va o‘zbek/rus tillarida guruhlar.',
      de: '19 Praxispartner (Hilton, Bentley, School 21, RKTU, TDTU, THD Deggendorf), über 50 Praktiker sowie Gruppen auf Usbekisch und Russisch.',
    },
    metric: {
      ru: '19 партнёров · Узб / Рус',
      uz: '19 hamkor · O‘zb / Rus',
      de: '19 Partner · UZ / RU Gruppen',
    },
  },
];

export const UI_COPY = {
  ru: {
    nav: {
      home: 'Главная',
      programs: 'Программы',
      german: 'Германский трек',
      teachers: 'Преподаватели',
      campuses: 'Филиалы',
      news: 'Новости',
      cta: 'Подать заявку',
      call: 'Позвонить',
      aiChat: 'AI-чат',
    },
    hero: {
      kicker: 'Ташкент · С 2022 года · Государственная лицензия',
      title: 'Офлайн-техникум с государственным дипломом и 8 профессиями',
      subtitle:
        'Двухлетняя очная подготовка для учеников 9–11 классов и начинающих специалистов на узбекском и русском языках. 4 филиала в Ташкенте и Германский техникум на Юнусабаде.',
      primaryCta: 'Подать заявку',
      secondaryCta: 'Спросить AI-консультанта',
      callCta: '+998 55 588 44 77',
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
      detailsBtn: 'Программа',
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
    teachers: {
      title: 'Преподаватели и дипломы квалификации',
      subtitle: 'Практикующие специалисты из IT, химии, дизайна, финансов и международных программ',
      viewAll: 'Все преподаватели',
      diplomaBtn: 'Смотреть диплом / сертификат',
      expLabel: 'Стаж',
      yearsSuffix: 'лет',
      empty: 'Список преподавателей обновляется.',
    },
    midCta: {
      kicker: 'Быстрая запись на консультацию и вступительный экзамен',
      title: 'Отправь заявку сейчас — зафиксируй место на 2026/2027 год',
      subtitle: 'Оставьте контакты за 20 секунд или позвоните в приёмную комиссию прямо сейчас.',
      submitBtn: 'Отправь заявку сейчас',
      callBtn: 'Позвонить в приёмную',
      success: 'Заявка отправлена! Мы перезвоним в ближайшее рабочее время.',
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
      home: 'Bosh sahifa',
      programs: 'Yo‘nalishlar',
      german: 'Germaniya treki',
      teachers: 'Ustozlar',
      campuses: 'Filiallar',
      news: 'Yangiliklar',
      cta: 'Ariza topshirish',
      call: 'Qo‘ng‘iroq',
      aiChat: 'AI-chat',
    },
    hero: {
      kicker: 'Toshkent · 2022-yildan · Davlat litsenziyasi',
      title: 'Davlat diplomi va 8 ta zamonaviy kasbga ega oflayn texnikum',
      subtitle:
        '9–11-sinf o‘quvchilari va boshlovchi mutaxassislar uchun o‘zbek va rus tillarida 2 yillik kunduzgi ta’lim. Toshkentda 4 ta filial va Yunusoboddagi Germaniya texnikumi.',
      primaryCta: 'Ariza topshirish',
      secondaryCta: 'AI-maslahatchidan so‘rash',
      callCta: '+998 55 588 44 77',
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
      detailsBtn: 'Dastur',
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
    teachers: {
      title: 'Ustozlar tarkibi va malaka diplomlari',
      subtitle: 'IT, kimyo, dizayn, moliya va xalqaro dasturlar bo‘yicha amaliyotchi mutaxassislar',
      viewAll: 'Barcha ustozlar',
      diplomaBtn: 'Diplom / sertifikatni ko‘rish',
      expLabel: 'Tajriba',
      yearsSuffix: 'yil',
      empty: 'O‘qituvchilar ro‘yxati yangilanmoqda.',
    },
    midCta: {
      kicker: 'Maslahat va kirish imtihoniga tezkor yozilish',
      title: 'Hozir ariza yuboring — 2026/2027-o‘quv yili uchun joy band qiling',
      subtitle: '20 soniyada raqamingizni qoldiring yoki qabul komissiyasiga qo‘ng‘iroq qiling.',
      submitBtn: 'Hozir ariza yuboring',
      callBtn: 'Qabulga qo‘ng‘iroq',
      success: 'Ariza qabul qilindi! Tez orada siz bilan bog‘lanamiz.',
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
  de: {
    nav: {
      home: 'Startseite',
      programs: 'Programme',
      german: 'Deutsches Technikum',
      teachers: 'Lehrkräfte',
      campuses: 'Standorte',
      news: 'Aktuelles',
      cta: 'Jetzt bewerben',
      call: 'Anrufen',
      aiChat: 'KI-Berater',
    },
    hero: {
      kicker: 'Taschkent · Seit 2022 · Staatlich lizenziert',
      title: 'Präsenz-Technikum mit staatlichem Diplom und 8 Berufswegen',
      subtitle:
        'Zweijähriges Vollzeitstudium für Schülerinnen und Schüler der Klassen 9–11 auf Usbekisch und Russisch. 4 Standorte in Taschkent inklusive unseres Schwerpunkts Deutsches Technikum in Yunusabad.',
      primaryCta: 'Jetzt bewerben',
      secondaryCta: 'KI-Berater fragen',
      callCta: '+998 55 588 44 77',
      stats: [
        { value: '700+', label: 'Studierende im Präsenzunterricht' },
        { value: '50+', label: 'Dozenten aus der Praxis' },
        { value: '4', label: 'Standorte in Taschkent' },
        { value: '8', label: 'staatlich lizenzierte Programme' },
      ],
    },
    marquee: {
      title: 'Partner für Praktika, Zertifizierung und internationale Programme',
    },
    advantages: {
      title: 'Warum Familien Topex Texnikum wählen',
      subtitle: 'Staatliche Akkreditierung, 4 Standorte und echte Berufspraxis',
      germanBadge: 'Prioritätsprogramm · Yunusabad (Bogishamol 276)',
      germanTitle: 'Topex Deutsches Technikum',
      germanDesc:
        'Spezialisierte Ausbildung am Campus Yunusabad (Bogishamol-Straße 276) nach Standards deutscher Partner: THD Deggendorf, Bildungswerk, Klara Oppenheimer Schule, BFS, vhs und telc-Zertifizierung.',
      licenseBtn: '4 Lizenz-Scans ansehen',
      items: [
        {
          num: '01',
          title: 'Staatliches Diplom',
          text: 'Offizielle Lizenz für alle 8 Fachrichtungen. Absolventen erhalten ein staatlich anerkanntes Fachschuldiplom.',
        },
        {
          num: '02',
          title: '50+ Praktiker als Lehrkräfte',
          text: 'Unterricht durch aktive Experten aus IT, Bankwesen, Design, Chemie und Hotellerie inklusive Olympiaden-Training.',
        },
        {
          num: '03',
          title: '4 Standorte & Wohnheim',
          text: 'Hauptcampus Chilonzor, Sergeli, Yunusabad (Bogishamol 276) und Deutsches Technikum. Wohnheim: 1.000.000 UZS/Monat.',
        },
        {
          num: '04',
          title: 'Klare schriftliche Prüfungen',
          text: 'Schriftliche Aufnahmeprüfung in Mathematik & Muttersprache (UZ/RU) mit Ergebnis in 3 Werktagen.',
        },
      ],
    },
    outcomes: {
      title: 'Karrierewege und Perspektiven nach dem Abschluss',
      subtitle: 'Strukturierter Weg nach der 9. oder 11. Klasse ohne Zeitverlust',
    },
    directions: {
      title: '8 staatlich lizenzierte Programme',
      subtitle: '2 Jahre Präsenzpraxis — ideal für Einsteiger und zur Spezialisierung',
      filters: {
        all: 'Alle 8 Programme',
        'it-design': 'IT & Design',
        'business-hospitality': 'Wirtschaft & Hotel',
        'lab-bio': 'Labor & Chemie',
      },
      applyBtn: 'Fachrichtung wählen',
      detailsBtn: 'Details',
    },
    roadmap: {
      title: 'Studienverlauf & Prüfungen in 2 Jahren',
      subtitle: 'Von der Aufnahmeprüfung bis zum staatlichen Diplom',
    },
    gallery: {
      title: 'Campus- und Studentenleben in Bildern',
      subtitle: 'Hörsäle, Labore, Wohnheim, Wissenschaftsolympiaden und Partnerpraktika',
      filters: {
        all: 'Alle Fotos (10)',
        campuses: 'Standorte',
        'classes-labs': 'Unterricht & Labore',
        'dorm-events': 'Wohnheim & Events',
      },
    },
    teachers: {
      title: 'Lehrkräfte & Qualifikationsnachweise',
      subtitle: 'Praxisnahe Dozentinnen und Dozenten mit verifizierten Diplomen',
      viewAll: 'Alle Lehrkräfte',
      diplomaBtn: 'Diplom / Zertifikat öffnen',
      expLabel: 'Erfahrung',
      yearsSuffix: 'Jahre',
      empty: 'Das Kollegium wird derzeit aktualisiert.',
    },
    midCta: {
      kicker: 'Direkte Anmeldung zur Beratung & Aufnahmeprüfung',
      title: 'Jetzt Bewerbung senden — Studienplatz für 2026/2027 sichern',
      subtitle: 'Kontaktdaten in 20 Sekunden übermitteln oder direkt in der Zulassungsstelle anrufen.',
      submitBtn: 'Jetzt Bewerbung senden',
      callBtn: 'Studienberatung anrufen',
      success: 'Bewerbung erhalten! Wir melden uns umgehend telefonisch.',
    },
    admissions: {
      title: 'Studiengebühren, Aufnahme & häufige Fragen',
      subtitle: 'Transparente Konditionen in Usbekischen Som (UZS) für 2026/2027',
      tuitionTitle: 'Studium (2 Jahre)',
      tuitionMonth: '2.500.000 UZS / Monat',
      tuitionYear: '20.000.000 UZS / Jahr',
      dormTitle: 'Studentenwohnheim',
      dormMonth: '1.000.000 UZS / Monat',
      dormYear: '10.000.000 UZS / Jahr',
      grantsNote: 'Leistungsstipendien werden bei der Einschreibung angerechnet. Hauptaufnahme Mai–September, Bewerbung ganzjährig.',
      objectionsTitle: 'Die wichtigsten Fragen von Eltern und Bewerbern',
    },
    branches: {
      title: 'Standorte in Taschkent & Kontakte',
      subtitle: 'Chilonzor ist der Hauptcampus; das Deutsche Technikum befindet sich in Yunusabad (Bogishamol 276)',
      copyAddress: 'Adresse kopieren',
      copyCoords: 'Koordinaten kopieren',
      copied: 'Kopiert',
      mapLabel: 'Interaktive Karte des ausgewählten Campus',
    },
    news: {
      title: 'Neuigkeiten & Veranstaltungen',
      subtitle: 'Termine der Zulassungsstelle, Olympiadenergebnisse und Partnerprogramme',
      showAll: 'Alle anzeigen (bis 50)',
      showRecent: 'Letzte 15 anzeigen',
      readMore: 'Vollständig lesen',
      empty: 'Derzeit liegen noch keine Meldungen vor. Aktuelle Termine erhalten Sie über den KI-Berater oder telefonisch.',
      error: 'Nachrichten konnten nicht geladen werden. Bitte rufen Sie unsere Studienberatung an.',
    },
    consultationStrip: {
      title: 'Fragen zur Wahl des Programms oder Standorts?',
      subtitle: 'Senden Sie eine Anfrage, schreiben Sie auf Telegram oder fragen Sie unseren KI-Berater.',
      applyBtn: 'Jetzt bewerben',
      telegramBtn: 'Auf Telegram schreiben',
      aiBtn: 'KI-Berater fragen',
    },
    form: {
      title: 'Bewerbung um einen Studienplatz',
      subtitle: 'Ihre Anfrage geht direkt an unsere Studienberatung und @TopExTexnikum_bot.',
      nameLabel: 'Vor- und Nachname (Schüler/in oder Eltern)',
      namePlaceholder: 'z. B. Aziz Karimov',
      phoneLabel: 'Telefonnummer',
      directionLabel: 'Gewünschte Fachrichtung',
      languageLabel: 'Unterrichts- und Prüfungssprache',
      branchLabel: 'Bevorzugter Standort',
      consentLabel: 'Ich stimme der Verarbeitung meiner Daten zur Studienberatung zu',
      submitBtn: 'Bewerbung absenden',
      submitting: 'Wird gesendet...',
      successTitle: 'Bewerbung eingegangen',
      successBody: 'Ihre Anfrage wurde an Topex Texnikum übermittelt. Eine erneute Sendung ist nach 5 Minuten möglich.',
      newAppBtn: 'Später neue Anfrage senden',
      cooldownMsg: 'Anfragen sind alle 5 Minuten möglich. Bitte warten Sie noch',
    },
    footer: {
      rights: 'Topex Texnikum · Taschkent',
    },
  },
} as const;
