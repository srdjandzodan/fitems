export const STUDIO_STATS = [
  { value: '48+', label: 'recenzija klijenata' },
  { value: '30 min', label: 'trening koji staje u dan' },
  { value: 'max 2', label: 'osobe po terminu' },
  { value: '7–14 dana', label: 'redovno merenje' },
];

export const PAIN_POINTS = [
  'Posao, deca, smene. Nema vremena za sat i po u teretani.',
  'Stomak i obimi koji ne reaguju na brojanje kalorija.',
  'Strah od teretane i toga da ne znate šta radite.',
  'Vaga stoji, a ne znate da li uopšte napredujete.',
];

export const PHILOSOPHY_PILLARS = [
  {
    title: 'Telo',
    description: 'Jači mišići, zategnutije telo, manji obimi. Merimo centimetre i snagu.',
  },
  {
    title: 'Navike',
    description: 'Ishrana bez gladovanja, koja se uklapa u porodicu, slave i praznike.',
  },
  {
    title: 'Glava',
    description: 'Kad vidite napredak na papiru, prestajete da odustajete.',
  },
];

export const NF_METHOD_STEPS = [
  {
    step: '01',
    title: 'Procena',
    description: 'Razgovor, upitnik, merenje obima i težine i prvi probni trening.',
  },
  {
    step: '02',
    title: 'Plan',
    description: 'Individualni program treninga snage, menjan na oko 6 nedelja, i plan ishrane po vašem ukusu.',
  },
  {
    step: '03',
    title: 'Alati',
    description: 'Vakum, EMS i roler dodajemo tamo gde vama pomažu.',
  },
  {
    step: '04',
    title: 'Merenje i korekcije',
    description: 'Na 7–14 dana redovno merenje, a plan menjamo dok ne radi za vas.',
  },
];

export interface TransformationTool {
  id: string;
  tag: 'OSNOVA' | 'ALAT';
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
}

export const TRANSFORMATION_TOOLS: TransformationTool[] = [
  {
    id: 'trening-snage',
    tag: 'OSNOVA',
    title: 'Trening snage',
    description: 'Rad sa trenerom, najviše 2 osobe po terminu. Gradi mišiće, oblik i čvrstinu koja ostaje.',
    image: '/images/alat-trening-snage.jpg',
    imageAlt: 'Šipka i tegovi u teretani New Fitems',
    objectPosition: '60% 50%',
  },
  {
    id: 'vodjena-ishrana',
    tag: 'OSNOVA',
    title: 'Vođena ishrana',
    description: 'Plan od 2 dana koja se rotiraju, nedeljne izmene i merenja. Bez gladovanja.',
    image: '/images/alat-vodjena-ishrana.jpg',
    imageAlt: 'Zdrave namirnice: jaja, pirinač, povrće, voće i jogurt',
    objectPosition: '50% 50%',
  },
  {
    id: 'vakum-trake',
    tag: 'ALAT',
    title: 'Vakum trake',
    description: 'Kardio od 30 minuta u kapsuli sa infracrvenim grejanjem. Pomaže kod natečenosti i obima.',
    image: '/images/alat-vakum-trake.jpg',
    imageAlt: 'Klijentkinja na vakum traci sa infracrvenim grejanjem',
    objectPosition: '50% 45%',
  },
  {
    id: 'ems-trening',
    tag: 'ALAT',
    title: 'EMS trening',
    description: '30 minuta vežbi sa trenerom u odelu za elektrostimulaciju. Intenzivno, bez opterećenja zglobova.',
    image: '/images/alat-ems-trening.jpg',
    imageAlt: 'EMS trening sa bučicom, trener podešava intenzitet na tabletu',
    objectPosition: '40% 40%',
  },
  {
    id: 'ems-sculpt',
    tag: 'ALAT',
    title: 'EMS Sculpt',
    description: 'Ležeći tretman od 30 minuta za stomak, zadnjicu ili butine. Dopuna treningu.',
    image: '/images/alat-ems-sculpt.jpg',
    imageAlt: 'EMS Sculpt tretman na stomaku',
    objectPosition: '50% 50%',
  },
  {
    id: 'madero-roler',
    tag: 'ALAT',
    title: 'Madero roler',
    description: '15 minuta anticelulit masaže posle vakum treninga, uključeno u cenu.',
    image: '/images/alat-madero-roler.jpg',
    imageAlt: 'Dve klijentkinje na madero rolerima',
    objectPosition: '50% 50%',
  },
];

export interface ProgramPackage {
  id: string;
  name: string;
  subtitle: string;
  price?: string;
  period?: string;
  badge?: string;
  description?: string;
  features?: string[];
  ctaLabel: string;
  highlighted?: boolean;
  isWaitlist?: boolean;
  serviceValue: string;
}

export const PROGRAMS: ProgramPackage[] = [
  {
    id: 'start',
    name: 'Start',
    subtitle: 'Za početnike i povratak posle pauze',
    price: '12.000',
    period: 'din / 30 dana',
    features: [
      '12 vakum treninga (3× nedeljno)',
      'Madero roler posle svakog',
      'Početno merenje',
    ],
    ctaLabel: 'Prijavi se',
    serviceValue: 'Program Start (12.000 din / 30 dana)',
  },
  {
    id: 'transformacija',
    name: 'Transformacija',
    badge: 'NAJČEŠĆI IZBOR',
    subtitle: 'Snaga + kondicija, preporuka za sve',
    price: '14.000',
    period: 'din / 30 dana',
    features: [
      '8 treninga snage sa trenerom',
      '4 vakum treninga + roler',
      'Individualni program',
      'Merenje napretka',
    ],
    ctaLabel: 'Prijavi se',
    highlighted: true,
    serviceValue: 'Program Transformacija (14.000 din / 30 dana)',
  },
  {
    id: 'transformacija-plus',
    name: 'Transformacija+',
    subtitle: 'Kompletan sistem za najbrže rezultate',
    price: '20.000',
    period: 'din / 30 dana',
    features: [
      'Sve iz Transformacije',
      'Vođena ishrana, nedeljne izmene',
      'Na 7–14 dana redovno merenje',
      'Podrška porukama',
    ],
    ctaLabel: 'Prijavi se',
    serviceValue: 'Program Transformacija+ (20.000 din / 30 dana)',
  },
  {
    id: 'online',
    name: 'Online',
    badge: 'uskoro',
    subtitle: 'Niste iz Nove Pazove?',
    description: 'Isti sistem treninga i ishrane, uz video bazu vežbi i podršku porukama.',
    ctaLabel: 'Lista čekanja',
    isWaitlist: true,
    serviceValue: 'Online program – lista čekanja',
  },
];

export const CLIENT_RESULTS = [
  {
    name: 'Jasmina',
    initials: 'JA',
    metric: '−11 cm · −6 kg',
    timeframe: 'Prvi mesec',
    protocol: 'Trening snage + vakum 3× nedeljno',
    description: '−11 cm u prvom mesecu, uz trening snage i vakum 3× nedeljno. Bolja energija i san.',
  },
  {
    name: 'Milica',
    initials: 'MI',
    metric: '−11 cm',
    timeframe: 'Manje od 2 meseca',
    protocol: 'Vođena ishrana + trening',
    description: 'Za manje od 2 meseca, iako je usred plana spremala slavu.',
  },
  {
    name: 'Jovan',
    initials: 'JO',
    metric: '−7 kg · −7 cm',
    timeframe: 'Nedeljno praćenje',
    protocol: 'Trening snage + vođena ishrana',
    description: 'Trening snage i vođena ishrana, sa nedeljnim merenjem i korekcijama.',
  },
  {
    name: 'Nemanja',
    initials: 'NE',
    metric: '−5 cm struk',
    timeframe: 'Prve nedelje bez dijete',
    protocol: 'Trening snage + korekcija navika',
    description: 'Vaga stoji prve 2 nedelje, struk ne. Zadržao je snagu, bez gladovanja.',
  },
];

export const CLIENT_QUOTES = [
  {
    quote: 'Mesto gde ulaziš bez straha, stida.',
    author: 'Google recenzija · nikad pre nije trenirala',
  },
  {
    quote: 'Konačno studio gde se trenira.',
    author: 'Jelena',
  },
  {
    quote: 'Pored njih ne može da se odustane.',
    author: 'Maja',
  },
  {
    quote: 'Treninzi kratki, a efektni.',
    author: 'Google recenzija',
  },
  {
    quote: 'Sa Vukom nema zezanja.',
    author: 'Jelena · ne voli klasičnu teretanu',
  },
  {
    quote: 'Prija za telo i za glavu.',
    author: 'Jelena · vakum trening',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Vuk Đorić',
    role: 'Vlasnik i glavni trener',
    image: '/images/tim-vuk.jpg',
    bio: 'Personalni fitnes trener (FSFV). Završio jednogodišnje školovanje na Eternal Fit Akademiji 2.0. Lično vodi programe treninga i ishrane.',
  },
  {
    name: 'Lazar',
    role: 'Trener',
    image: '/images/tim-lazar.jpg',
    bio: 'Personalni fitnes trener, završio Konzulat akademiju za ličnog trenera. Amaterski MMA borac.',
  },
];

export const STUDIO_FEATURES = [
  'Najviše 2 osobe po terminu u teretani',
  '4 privatne svlačionice, tuš i fen',
  'Zakazivanje preko aplikacije',
  'Zamrzavanje paketa do 7 dana kod bolesti',
  'Parking ispred studija i kod Disa preko puta',
];

export const STUDIO_FAQ = [
  {
    question: 'Nikad nisam trenirao/la. Da li je ovo za mene?',
    answer: 'Jeste. Većina klijenata kreće od nule. Prvi trening je opušten: 2–3 vežbe i procena, bez pritiska.',
  },
  {
    question: 'Da li vakum topi salo?',
    answer: 'Ne sam. Pomaže kod natečenosti, cirkulacije i obima, a mast se gubi kroz ishranu i trening. Zato je alat u sistemu.',
  },
  {
    question: 'Koliko često treba da dolazim?',
    answer: 'Preporuka je 3–4 puta nedeljno, minimum 2. Bolje doći i odraditi 20% nego ne doći.',
  },
  {
    question: 'Kada ću videti rezultate?',
    answer: 'Na 7–14 dana redovno merenje, pa napredak vidite crno na belo. Centimetri se često pomere pre vage.',
  },
  {
    question: 'Moram li da se odreknem hrane koju volim?',
    answer: 'Ne. Plan pravimo od namirnica koje volite i uklapamo ga u porodicu, slave i praznike.',
  },
  {
    question: 'Ima li ograničenja za vakum?',
    answer: 'Nije za trudnice i osobe sa problemima sa venama i kapilarima. To proveravamo na konsultaciji.',
  },
];

export const GOAL_OPTIONS = [
  'Zategnuto telo',
  'Manji obimi',
  'Snaga i forma',
  'Telo posle trudnoće',
  'Zdravije navike',
];

export const DEFAULT_BOOKING_SERVICE = 'Besplatna konsultacija';

export const BOOKING_SERVICE_OPTIONS = [
  {
    value: 'Besplatna konsultacija',
    label: 'Besplatna konsultacija, merenje i probni trening',
  },
  {
    value: 'Program Start (12.000 din / 30 dana)',
    label: 'Start (12.000 din / 30 dana)',
  },
  {
    value: 'Program Transformacija (14.000 din / 30 dana)',
    label: 'Transformacija (14.000 din / 30 dana)',
  },
  {
    value: 'Program Transformacija+ (20.000 din / 30 dana)',
    label: 'Transformacija+ (20.000 din / 30 dana)',
  },
  {
    value: 'Online program – lista čekanja',
    label: 'Online program (lista čekanja)',
  },
];

export const CONTACT_INFO = {
  phone: '+381692707889',
  phoneDisplay: '069 270 7889',
  phoneIntl: '+381 69 270 7889',
  email: 'newfitems.oxybaric@gmail.com',
  address: 'Kralja Petra I Karađorđevića 87, Nova Pazova',
  addressNote: 'Preko puta Dis marketa, u zgradi Admiral Bet kladionice, ispred autobuske stanice',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kralja+Petra+I+Kara%C4%91or%C4%91evi%C4%87a+87+Nova+Pazova',
  instagramUrl: 'https://www.instagram.com/newfitems.novapazova/',
  facebookUrl: 'https://www.facebook.com/newfitemsstudio/?locale=sr_RS',
  tiktokUrl: 'https://www.tiktok.com/@new.fitems',
  parking: 'Ispred studija i besplatno kod Disa preko puta do 21h',
  workingHours: {
    weekdays: 'Pon–Pet 7:30–12 i 16–20',
    saturdaySunday: 'Subota 8–12 · Nedelja ne radimo',
  },
};
