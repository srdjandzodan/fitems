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
    quote:
      'Oduševljena sam celokupnim pristupom i atmosferom. Vuk pažljivo prati napredak, prilagođava treninge individualnim ciljevima i uvek ima razumevanja za moj promenljiv poslovni raspored. Već posle mesec dana sam primetila razliku u obimu i ne planiram da stanem. Topla preporuka!',
    author: 'Vanja',
    initials: 'VA',
    context: 'Mesec dana · već manji obimi',
  },
  {
    quote:
      'Mesto na kom se čovek oseća kao kod kuće — gde ulaziš bez straha i stida, sa osmehom. Nikada pre nisam bila u teretani niti na spravama, odvojila sam vreme pored dece i obaveza i svakom bih preporučila, jer ovo nije samo gubljenje kilograma, već pravo rasterećenje posle dana.',
    author: 'Sandra',
    initials: 'SA',
    context: 'Prvi put na treningu · bez straha i stida',
  },
  {
    quote:
      'Jako sam zadovoljna rezultatima — već skoro tri meseca treniram i osećam ne samo fizičko, nego i mentalno olakšanje. Do sada nisam imala osećaj da se iskreno radujem treningu i da jedva čekam opet da dođem, sve zahvaljujući treneru i pozitivnoj energiji u studiju.',
    author: 'Lara',
    initials: 'LA',
    context: 'Skoro 3 meseca treninga',
  },
  {
    quote:
      'Prezadovoljan sam treninzima — najviše mi odgovaraju fleksibilnost i opuštenost, sve se lako dogovorimo! Puno se bolje osećam, imam više energije i mnogo mi je lakše da sedim ceo dan na poslu. Treninzi su zanimljivi i motiviše me konstantan napredak.',
    author: 'Jovan',
    initials: 'JO',
    context: 'Više energije i lakše sedenje na poslu',
  },
  {
    quote:
      'Veoma sam zadovoljna treninzima do sada. Atmosfera u studiju je prijatna, a trener je uvek otvoren za sva pitanja i posvećen svakom vežbaču. Osećam se energičnije, nadutost je manja i razliku primećujem ne samo ja već i drugi — tri meseca bez preskočenog treninga sve govori.',
    author: 'Milica',
    initials: 'MI',
    context: '3 meseca bez preskočenog treninga',
  },
  {
    quote:
      'Najviše mi se sviđa fleksibilnost zakazivanja termina jer radite i pre podne i posle podne. Meni najviše prija traka pošto volim kardio — brzo se vidi izduvavanje i topljenje u predelu donjeg stomaka, a u kombinaciji sa sculpt i EMS treningom stomak se još više zategne.',
    author: 'Članica studija',
    initials: 'NF',
    context: 'Vakum traka + EMS · termini pre i posle podne',
  },
];

export const CLIENT_STORIES = [
  {
    name: 'Jovana',
    city: 'Nova Pazova',
    result: '−5 kg i −15 cm u struku',
    quote:
      'Za mesec dana — 5 kg manje i 15 cm u obimu struka. Zahvalna sam na podršci oko mog ludog radnog vremena. Da nije bilo vas, teško bih ovo uspela — pored EMS-a i vakuma rezultati su vidljivi, idemo dalje!',
    tag: 'EMS + Vakum',
    avatar: 'JO',
  },
  {
    name: 'Milica',
    city: 'Stara Pazova',
    result: '−9 kg i osećaj lakoće',
    quote:
      'Izgubila sam 9 kg i obimi su se smanjili. Moj posao je vezan za sedenje — uz treninge na spravama izbacila sam tečnost koja se zadržavala u donjem delu tela. Preporuka za New Fitems!',
    tag: 'Vakum + EMS',
    avatar: 'MI',
  },
  {
    name: 'Marija',
    city: 'Nova Pazova',
    result: 'Zategnuto telo za 1.5 mesec',
    quote:
      'Prezadovoljna sam treninzima i atmosferom. Nisam očekivala ovakve rezultate za samo mesec i po dana. Telo je zategnuto, kondicija bolja, mišići definisaniji. Vuk i Lazar su sjajan tim!',
    tag: 'EMS + Madero',
    avatar: 'MA',
  },
  {
    name: 'Tamara',
    city: 'Nova Pazova',
    result: '8 treninga u 2 nedelje',
    quote:
      'Fleksibilni ste, sa mojim radnim vremenom mi to baš znači. Treninzi su mi super, nije mi naporno da dolazim — atmosfera je opuštena, komunikacija odlična, vezala sam 8 treninga u 2 nedelje i već primećujem da je obim struka manji.',
    tag: 'Fleksibilni termini',
    avatar: 'TA',
  },
  {
    name: 'Sandra',
    city: 'Nova Pazova',
    result: 'Sa 96.7 kg na 90 kg',
    quote:
      'Ja sam osoba koja nikad nije volela klasičnu teretanu — ali u ovom studiju mi je trening pravo uživanje. Sa 96.7 kg došli smo do 90 kg i nastavljamo dalje sa osmehom!',
    tag: 'Transformacija',
    avatar: 'SA',
  },
  {
    name: 'Dragana',
    city: 'Nova Pazova',
    result: 'Čak do −16 cm u obimima',
    quote:
      'Veoma sam zadovoljna treninzima i rezultatima. Obim se smanjio čak do 16 cm na pojedinim delovima tela. Treneri su izuzetno komunikativni i posvećeni. Sve preporuke!',
    tag: 'Madero + Vakum',
    avatar: 'DR',
  },
];

export interface InstagramReel {
  id: string;
  title: string;
  category: string;
  description: string;
  thumbnailUrl: string;
  reelUrl: string;
  embedUrl: string;
}

export const INSTAGRAM_REELS: InstagramReel[] = [
  {
    id: 'DcjJEo5MyVZ',
    title: 'Maja se uz EMS trening oblikovala i zategla',
    category: 'Rezultati',
    description: 'Transformacija i oblikovanje tela uz redovan EMS trening i posvećenost.',
    thumbnailUrl: '/images/reel-1.jpg',
    reelUrl: 'https://www.instagram.com/reel/DcjJEo5MyVZ/',
    embedUrl: 'https://www.instagram.com/reel/DcjJEo5MyVZ/embed/',
  },
  {
    id: 'DMfndpJtsF4',
    title: 'Ovo sam ja danas!',
    category: 'Rezultati',
    description: 'Vidljiva promena, nova energija i ponos na postignute rezultate.',
    thumbnailUrl: '/images/reel-2.jpg',
    reelUrl: 'https://www.instagram.com/reel/DMfndpJtsF4/',
    embedUrl: 'https://www.instagram.com/reel/DMfndpJtsF4/embed/',
  },
  {
    id: 'DZaUtZwsrFk',
    title: 'Izgubila sam 7 kilograma!',
    category: 'Rezultati',
    description: 'Konkretan gubitak 7 kg uz 30-minutne vođene treninge i plan ishrane.',
    thumbnailUrl: '/images/reel-3.jpg',
    reelUrl: 'https://www.instagram.com/reel/DZaUtZwsrFk/',
    embedUrl: 'https://www.instagram.com/reel/DZaUtZwsrFk/embed/',
  },
  {
    id: 'DYAPfADM3c1',
    title: 'Od kad sam krenula osećam se mnogo bolje',
    category: 'Rezultati',
    description: 'Više energije u toku dana, manje napetosti u leđima i osećaj lakoće.',
    thumbnailUrl: '/images/reel-4.jpg',
    reelUrl: 'https://www.instagram.com/reel/DYAPfADM3c1/',
    embedUrl: 'https://www.instagram.com/reel/DYAPfADM3c1/embed/',
  },
  {
    id: 'DTx1kDcDJvO',
    title: 'Smršala sam 5kg uz 2 sata nedeljno',
    category: 'Rezultati',
    description: 'Maksimalna efikasnost za zauzete dame koje imaju samo 2 sata nedeljno.',
    thumbnailUrl: '/images/reel-5.jpg',
    reelUrl: 'https://www.instagram.com/reel/DTx1kDcDJvO/',
    embedUrl: 'https://www.instagram.com/reel/DTx1kDcDJvO/embed/',
  },
  {
    id: 'DXmrViGDBgD',
    title: 'Kratka poruka za sve mame',
    category: 'Rezultati',
    description: 'Iskrena poruka podrške za sve mame koje žele da povrate svoju formu.',
    thumbnailUrl: '/images/reel-6.jpg',
    reelUrl: 'https://www.instagram.com/reel/DXmrViGDBgD/',
    embedUrl: 'https://www.instagram.com/reel/DXmrViGDBgD/embed/',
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
