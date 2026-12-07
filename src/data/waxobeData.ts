export interface Officer {
  role: string;
  name: string;
}

export interface HistoryStage {
  period: string;
  location: string;
  title: string;
  description: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  category: string;
  specs: string;
  description: string;
  image: string;
  alt: string;
}

export interface LeagueInfo {
  id: string;
  name: string;
  status: 'Active' | 'Seasonal' | 'Legacy Archive';
  schedule: string;
  cost: string;
  format: string;
  highlights: string[];
  contact?: {
    name: string;
    phone?: string;
    email?: string;
  };
  note?: string;
}

export interface WeeklyResult {
  label: string;
  url: string;
}

export interface EventResult {
  name: string;
  date: string;
  category: 'Club Championship' | 'Lancaster / Vegas' | 'NFAA / State';
  format: 'PDF' | 'XLSX';
  url: string;
  featured?: boolean;
}

export interface MembershipTier {
  tier: string;
  initiationFee: string;
  annualDues: string;
  details: string;
}

export interface ClubDocument {
  title: string;
  description: string;
  format: string;
  url: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  actionLabel?: string;
  actionTarget?: string;
  isExternal?: boolean;
}

export const CLUB_INFO = {
  name: 'WA-XO-BE Archers',
  legalName: 'WA-XO-BE Archers, Inc.',
  foundedYear: 1946,
  affiliation: 'National Field Archery Association (NFAA)',
  stateAffiliation: 'New Jersey State Field Archery Association (NJSFAA)',
  tagline:
    'The largest archery club in New Jersey, comprised of archers of all skill levels, from beginner to professional.',
  mission:
    'Dedicated to promoting and developing the sport of archery and making it accessible to individuals of all ages.',
  acreage: '22.9 Acres',
  indoorLanes: '20 Lanes (NFAA Certified)',
  outdoorTargets: '28-Target Field & 3D Courses',
  address: {
    street: '53 Major Rd',
    cityStateZip: 'Monmouth Junction, NJ 08852',
    township: 'South Brunswick, New Jersey',
    directionsUrl:
      "https://www.google.com/maps/dir/''/53+Major+Rd,+Monmouth+Junction,+NJ+08852/@40.399602,-74.6155314,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x89c3c32a58b7caa9:0x3f9a115a7ca8d184!2m2!1d-74.5454915!2d40.3996231",
  },
  mailingAddress: {
    name: 'WA-XO-BE ARCHERS',
    box: 'P.O. BOX 547',
    cityStateZip: 'JACKSON, N.J. 08527',
  },
  contacts: {
    fridayShootsEmail: 'fridaynightshoots@gmail.com',
    fridayShootsSubjectUrl:
      'mailto:fridaynightshoots@gmail.com?subject=Friday%20Night%20Shoot%20Registration%20Request',
    groupsCoordinatorName: 'Bill Ward',
    groupsCoordinatorEmail: 'wwatcrd@aol.com',
    leaguesCoordinatorName: 'Kristina Kaye',
    leaguesCoordinatorPhone: '609-218-8628',
    leaguesCoordinatorEmail: 'kris@kristinakaye.us',
  },
  social: {
    instagram: 'https://www.instagram.com/waxobe_archers/',
    facebook: 'https://www.facebook.com/officialWaXoBe',
    joadFacebook: 'https://www.facebook.com/groups/WaXoBeJOAD/',
    clubTourVideo: 'https://www.youtube.com/watch?v=ejMX8a4MU0A',
    merchStore: 'https://yourstrulybymeg.com/collections/wa-xo-be-archers',
  },
};

export const HERO_MEDIA = {
  image: './src/assets/images/hero_indoor_range_1796469301151.jpg',
  alt: 'WA-XO-BE Archers 20-lane NFAA certified indoor archery target range with archers along the shooting line',
};

export const FEATURED_EVENT = {
  title: 'Lancaster 660',
  dateLabel: 'December 6th',
  subtitle: 'Club Indoor Qualification Shoot',
  description:
    'A "660" is the perfect score for the qualification round at the Lancaster Archery Classic. The score is achieved by shooting 60 arrows, each hitting the dead center of the target, which is a score of 11 on a standard Vegas target face.',
  recentChampionsUrl:
    'https://www.waxobe.com/_files/ugd/05e9fd_d230ed3d1b914139a57af80e703e4529.pdf',
};

export const ANNOUNCEMENTS = [
  {
    id: 'merchandise',
    title: 'Official Club Merchandise — Yours Truly Designs',
    category: 'Club Partnership',
    summary:
      'Wa-Xo-Be is proud to announce a partnership with Yours Truly Designs for Club Merchandise. 20% of all sales go directly to the Club.',
    linkLabel: 'Browse Club Merchandise',
    linkUrl: 'https://yourstrulybymeg.com/collections/wa-xo-be-archers',
    external: true,
  },
  {
    id: 'joad-update',
    title: 'WA-XO-BE JOAD Program Schedule Notice',
    category: 'Youth Archery',
    summary:
      'JOAD (Junior Olympic Archery Development) is scheduled to be starting soon. Check back for updates or follow the Wa-Xo-Be JOAD Facebook group for session announcements.',
    linkLabel: 'Visit JOAD Facebook Group',
    linkUrl: 'https://www.facebook.com/groups/WaXoBeJOAD/',
    external: true,
  },
  {
    id: 'friday-capacity',
    title: 'Friday Night Shoots Pre-Registration',
    category: 'Public Sessions',
    summary:
      'Public Friday Night Shoots run 7:00 PM – 9:00 PM (arrive by 6:30 PM) with capacity limited to 30 pre-registered archers on a first-come, first-served basis.',
    linkLabel: 'Register via Email',
    linkUrl:
      'mailto:fridaynightshoots@gmail.com?subject=Friday%20Night%20Shoot%20Registration%20Request',
    external: true,
  },
];

export const HISTORY_TIMELINE: HistoryStage[] = [
  {
    period: 'July 1946',
    location: 'Milltown, NJ',
    title: "Schwendemann's Taxidermy & Redman's Hall",
    description:
      "Organized in July 1946 by a group of archers for fun and competition. The first meeting was held in the back room of Schwendemann's Taxidermy Store with a 14-target range built in an old sandpit behind the store. As membership grew, meetings moved to Redman's Hall in Milltown.",
  },
  {
    period: '1950s',
    location: 'Tices Lane, East Brunswick',
    title: 'First 28-Target Woodland Field Course',
    description:
      'A housing development forced the move from the Milltown sandpit to a heavily wooded tract on Tices Lane owned by the Sayre-Fischer Brick Company, where members built the club’s first 28-target field course.',
  },
  {
    period: 'Late 1950s – 1968',
    location: 'Fresh Ponds Rd, East Brunswick',
    title: 'Pine Barren Sandpit Course',
    description:
      "After another development project displaced the Tices Lane range, the club relocated to a third course on Fresh Ponds Road in East Brunswick in a sandpit pine barren setting owned by Walter Dallenbach.",
  },
  {
    period: '1968 – 1970',
    location: '53 Major Rd, South Brunswick',
    title: 'Permanent 22.9-Acre Home Purchased',
    description:
      'Following heated debate on owning vs. renting land, members voted to purchase a 22.9-acre tract on Major Road in South Brunswick. Moving bales, bow racks, benches, and the clubhouse by flatbed truck and vans spanned September to December 1968. A 14-target range opened in spring 1969, and the full 28-target course was completed in 1970.',
  },
  {
    period: '1970 – Present',
    location: 'Monmouth Junction, NJ',
    title: 'Modern Indoor & Outdoor Complex',
    description:
      'Today WA-XO-BE features an NFAA-certified 20-lane indoor target range, continually updated 3D and field courses, a broadhead-capable practice range, a dedicated member repair workshop, and a new outdoor equipment shed.',
  },
];

export const CLUB_OFFICERS: Officer[] = [
  { role: 'President', name: 'Lawrence Richard' },
  { role: 'Vice President', name: 'Heather Sia' },
  { role: 'Treasurer', name: 'Marsha Delisca' },
  { role: 'Corresponding Secretary', name: 'Jennifer DeWacker' },
  { role: 'Recording Secretary', name: 'Gaurav Kumar' },
  { role: 'Outdoor Range Captain', name: 'Paul Tarlicki' },
  { role: 'Indoor Range Captain', name: 'Nelson Kung' },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: 'indoor-range',
    title: '20-Lane NFAA Indoor Target Range',
    category: 'Indoor Facility',
    specs: '20 Lanes · 20 Yards · 24/7 Member Access',
    description:
      'NFAA-certified 20-lane indoor target hall hosting Friday Night public shoots, JOAD youth development, winter leagues, and state/club indoor championships.',
    image: './src/assets/images/hero_indoor_range_1796469301151.jpg',
    alt: '20-lane NFAA indoor target range at WA-XO-BE Archers',
  },
  {
    id: 'outdoor-field',
    title: '28-Target Outdoor Field & Practice Ranges',
    category: 'Outdoor Range',
    specs: '22.9 Wooded Acres · 28 Targets · Broadhead Side',
    description:
      'Cleared forest trails across 22.9 private acres in South Brunswick featuring a full 28-target NFAA field course plus an outdoor practice range with a designated broadhead side.',
    image: './src/assets/images/outdoor_field_course_1796469301570.jpg',
    alt: 'Outdoor 28-target field archery range in wooded South Brunswick tract',
  },
  {
    id: '3d-course',
    title: 'Marked & Woodland 3D Target Course',
    category: '3D Field Course',
    specs: '3D Foam Targets · Marked & Unmarked Trail',
    description:
      'Realistic 3D targets positioned along scenic woodland terrain, regularly refreshed to challenge bowhunters, families, and state championship competitors alike.',
    image: './src/assets/images/archery_3d_targets_1796469301477.jpg',
    alt: '3D foam archery target set along woodland trail',
  },
  {
    id: 'workbench',
    title: 'Member Bowpress & Arrow Saw Workbench',
    category: 'Workshop & Tuning',
    specs: 'Bowpress · Arrow Saw · Club Use',
    description:
      'On-site tuning and repair station outfitted with a club bowpress and precision arrow saw so members can build, cut, and tune equipment year-round.',
    image: './src/assets/images/bow_workbench_1796469301907.jpg',
    alt: 'Club archery repair workbench with bowpress and arrow saw',
  },
];

export const FRIDAY_NIGHT_SHOOTS = {
  title: 'Friday Night Shoots',
  subtitle: 'Public Open Archery & Beginner Instruction',
  schedule: 'Every Friday · 7:00 PM – 9:00 PM',
  arrivalRequirement: 'Must arrive by 6:30 PM',
  capacity: 'Limited to 30 pre-registered archers',
  pricing: [
    { group: 'Adults (18+)', fee: '$10' },
    { group: 'Youth (17 & under)', fee: '$5' },
    { group: 'Full-Time College Students (valid college ID required)', fee: '$5' },
  ],
  rules: [
    'Pre-registration is required on a first-come, first-served basis via email (fridaynightshoots@gmail.com); reservations are confirmed by reply email.',
    'Individuals must be 8 years or older to participate.',
    'No drop-offs: minors under 18 must be accompanied by their legal guardian, who must remain on site.',
    'All equipment is provided by the club free of charge. Personal bows are welcome but must be inspected by an instructor prior to shooting.',
    'First-time participants receive range & safety orientation and instruction from WA-XO-BE certified instructors, supervised by a senior staff member.',
    'Friday Night Shoots are not intended for birthday parties or large groups due to the 30-archer capacity. For Scout groups or team-building events, contact Bill Ward at wwatcrd@aol.com.',
  ],
};

export const JOAD_PROGRAM = {
  title: 'JOAD Program',
  fullName: 'Junior Olympic Archery Development',
  ages: 'Ages 8 to 20 · Recurve & Compound',
  statusNote:
    'JOAD is scheduled to be starting soon. Check back for updates on our Club Announcements Page or the Wa-Xo-Be JOAD Facebook group.',
  coaching: 'Led by USA Archery Certified Coaches and Instructors',
  description:
    'A program of USA Archery that teaches archery to young people, provides structured achievement awards, and supports progression from recreational shooting to state, national, Youth World Team, and US Olympic/Paralympic Archery Team trials.',
  benefits: [
    'Teaches range safety, proper shooting form, focus, self-confidence, and team building.',
    'Supports both recurve and compound divisions from introductory fundamentals to advanced competition.',
    'Pathway to local, regional, and national tournaments representing USA Archery.',
  ],
  image: './src/assets/images/youth_joad_coaching_1796469302848.jpg',
  alt: 'USA Archery certified coach guiding youth archer during JOAD instruction',
};

export const COMMUNITY_PROGRAMS = [
  'Rutgers University Student Classes (in collaboration with Rutgers University Office of Recreation and Community Development)',
  'Area Township Adult Education Programs',
  'Boy Scouts, Girl Scouts & Cub Scouts Group Sessions (scheduled via Bill Ward, wwatcrd@aol.com)',
  'Homeschooler Archery Instruction',
];

export const LEAGUES: LeagueInfo[] = [
  {
    id: 'trophy-league',
    name: 'Trophy League',
    status: 'Seasonal',
    schedule: 'Tuesdays at 7:00 PM · January – March',
    cost: '$5/week (Members) · $10/week (Non-Members)',
    format: '2-Shooter Teams · 300 Round (60 arrows, max 5 pts/arrow, 20 yards) · 80% Handicap',
    highlights: [
      'Starts Tuesday of the first full week of January and runs through the end of March.',
      'Select your own shooting partner or have one assigned by the league coordinator.',
      'Open to both recurve and compound bows.',
      'Trophies awarded to 1st, 2nd, and 3rd place teams plus Most Improved Shooter, concluding with a pizza party and award ceremony.',
    ],
  },
  {
    id: 'jersey-girls',
    name: 'Jersey Girls League',
    status: 'Active',
    schedule: 'Saturdays at 11:00 AM · Sept 6 – Dec 20 (16 Weeks, 11th Season)',
    cost: '$70 Season Fee (payable by Week #3 · includes Shooting Shirt)',
    format: 'Female-Only · 70% Handicap · Vegas 300 (3 arrows × 10 ends on Vegas 450 face)',
    highlights: [
      'Weeks 1–3 establish average; Week 4 (Sept 20) establishes BANK; competition begins Week 5 (Oct 4).',
      'Fun last-arrow "X" shoot every week (closest arrow wins a Dunkin’ Donuts card or $5 NJ Lottery Scratch-Off).',
      'Concludes with a pizza party, crowning of the new league champion, and a custom-designed championship award.',
    ],
    contact: {
      name: 'Kristina Kaye',
      phone: '609-218-8628',
      email: 'kris@kristinakaye.us',
    },
  },
  {
    id: 'traditional-league',
    name: 'Traditional League',
    status: 'Active',
    schedule: 'Wednesdays · 7:00 PM (Winter Indoor) / 6:00 PM (Spring & Summer Outdoor)',
    cost: '$5/week',
    format: 'Individual Competition · Traditional Equipment Only (no sights, cams/wheels, stabilizers, or releases)',
    highlights: [
      'Runs indoor sessions during the Winter months and outdoor sessions during Spring and Summer.',
      'Designed specifically for traditional archers shooting barebow/longbow/recurve without mechanical aids.',
      'First, second, and third place individual awards presented at season end.',
    ],
  },
  {
    id: 'joe-natalie',
    name: 'Joe Natalie Un-League',
    status: 'Legacy Archive',
    schedule: 'Historically Fridays at 1:00 PM (October – March)',
    cost: '$2/week',
    format: 'Non-Competitive · 4-Minute Clock · Any Bow or Target Type',
    highlights: [
      'Named in honor of long-time club participant Joe Natalie (passed in early 2016).',
      'Featured Sirius/XM oldies hosted by Kristina & Verna and a weekly coffee card or NJ Lottery ticket last-arrow challenge.',
    ],
    contact: {
      name: 'Kristina Kaye',
      phone: '609-218-8628',
      email: 'kris@kristinakaye.us',
    },
    note: 'After 15+ years, the Joe Natalie Un-League is no longer active due to lack of participants.',
  },
];

export const JERSEY_GIRLS_RESULTS: Record<'2026' | '2025' | '2024', WeeklyResult[]> = {
  '2026': [
    { label: 'Week 1', url: 'https://www.waxobe.com/_files/ugd/05e9fd_76c163e709994882960f2016b501a4aa.pdf' },
    { label: 'Week 2', url: 'https://www.waxobe.com/_files/ugd/05e9fd_7c5975b2e4934b43beca4a7017bea6ef.pdf' },
    { label: 'Week 3', url: 'https://www.waxobe.com/_files/ugd/05e9fd_56775f9437f74264b540da621456874a.pdf' },
    { label: 'Week 4', url: 'https://www.waxobe.com/_files/ugd/05e9fd_fc7465c5259a4a5a8f50c5ba0c843258.pdf' },
    { label: 'Week 5', url: 'https://www.waxobe.com/_files/ugd/05e9fd_d0d021546afb441fb4dafa0419238db9.pdf' },
    { label: 'Week 6', url: 'https://www.waxobe.com/_files/ugd/05e9fd_0fd75c5e1fc74dd294457c6264e6524a.pdf' },
    { label: 'Week 7', url: 'https://www.waxobe.com/_files/ugd/05e9fd_8bfbe18503ba4c3ab7cf5e8e6adaa556.pdf' },
    { label: 'Week 8', url: 'https://www.waxobe.com/_files/ugd/05e9fd_9ef5ff2da81b4ccba16917b9b27c26ee.pdf' },
    { label: 'Week 9', url: 'https://www.waxobe.com/_files/ugd/05e9fd_763430c479ac4ac3960ed16c8f9fbc40.pdf' },
    { label: 'Week 10', url: 'https://www.waxobe.com/_files/ugd/05e9fd_b3775abd9d37451c8f2cbc86f393fcd9.pdf' },
    { label: 'Week 11', url: 'https://www.waxobe.com/_files/ugd/05e9fd_d4f5742238514baab1edad56b6f32bba.pdf' },
    { label: 'Week 12', url: 'https://www.waxobe.com/_files/ugd/05e9fd_2923b94a1e4947ab89bfe85233f7b280.pdf' },
  ],
  '2025': [
    { label: 'Week 1', url: 'https://www.waxobe.com/_files/ugd/05e9fd_7b07e818cb854a2f882b01cadcca53b2.pdf' },
    { label: 'Week 2', url: 'https://www.waxobe.com/_files/ugd/05e9fd_efa8c565dfa944dd8f047ed88e1202a9.pdf' },
    { label: 'Week 3', url: 'https://www.waxobe.com/_files/ugd/05e9fd_7f911a42695b45b0841015751c3d54cf.pdf' },
    { label: 'Week 4', url: 'https://www.waxobe.com/_files/ugd/05e9fd_ac150e95bbe647c8afcd63f52d50bf3e.pdf' },
    { label: 'Week 5', url: 'https://www.waxobe.com/_files/ugd/05e9fd_0572236bd406439294759c66d2186718.pdf' },
    { label: 'Week 6', url: 'https://www.waxobe.com/_files/ugd/05e9fd_1bfe3ad61ff9474d85fd151a3e58b85b.pdf' },
    { label: 'Week 7', url: 'https://www.waxobe.com/_files/ugd/05e9fd_f842241a15bc4f17ac634894ade25505.pdf' },
    { label: 'Week 8', url: 'https://www.waxobe.com/_files/ugd/05e9fd_8d8ae9a2eee84d8ca2c65d65cc705e1c.pdf' },
    { label: 'Week 9', url: 'https://www.waxobe.com/_files/ugd/05e9fd_ba23a8c006014a579b0fa4a8e2f35aeb.pdf' },
    { label: 'Week 10', url: 'https://www.waxobe.com/_files/ugd/05e9fd_a504837eca9240aba3695e1cdb980e34.pdf' },
    { label: 'Week 11', url: 'https://www.waxobe.com/_files/ugd/05e9fd_f028ae2c3bf94c0ea0b9f1015da7169e.pdf' },
    { label: 'Week 12', url: 'https://www.waxobe.com/_files/ugd/05e9fd_b558e6d188db4ec18cfe26ea360a3d84.pdf' },
    { label: 'Week 13', url: 'https://www.waxobe.com/_files/ugd/05e9fd_d7cc24ead1834c25be8d56a1a4efa04c.pdf' },
    { label: 'Week 14', url: 'https://www.waxobe.com/_files/ugd/05e9fd_9bc4bbfa5bba43279d3dee14fafa6890.pdf' },
  ],
  '2024': [
    { label: 'Week 1', url: 'https://www.waxobe.com/_files/ugd/05e9fd_7b07e818cb854a2f882b01cadcca53b2.pdf' },
    { label: 'Week 2', url: 'https://www.waxobe.com/_files/ugd/05e9fd_f9dddc3bbd8d4c62913f126fbb9d2153.pdf' },
    { label: 'Week 3', url: 'https://www.waxobe.com/_files/ugd/05e9fd_7affa776716845a98ae2638b769f4e97.pdf' },
    { label: 'Week 4', url: 'https://www.waxobe.com/_files/ugd/05e9fd_cf70a7a1233640e485bc6eef46789b25.pdf' },
    { label: 'Week 5', url: 'https://www.waxobe.com/_files/ugd/05e9fd_d6b39fa3159f4fc58ca615bbad50d7ca.pdf' },
    { label: 'Week 6', url: 'https://www.waxobe.com/_files/ugd/05e9fd_cb60e64b46844762bf072c3519532156.pdf' },
    { label: 'Week 7', url: 'https://www.waxobe.com/_files/ugd/05e9fd_b7bd881fc70042059fc01635aa8b64cd.pdf' },
    { label: 'Week 8', url: 'https://www.waxobe.com/_files/ugd/05e9fd_c8058e48a23c42a1b5ba771f45858bfd.pdf' },
    { label: 'Week 9', url: 'https://www.waxobe.com/_files/ugd/05e9fd_e202e6e1999142ffa59c30a5c56cc6e7.pdf' },
    { label: 'Week 10', url: 'https://www.waxobe.com/_files/ugd/05e9fd_7a86e389e88140fc97b16f4230f974ec.pdf' },
    { label: 'Week 11', url: 'https://www.waxobe.com/_files/ugd/05e9fd_96b6d594560e4f72a9540a10c5d89b6f.pdf' },
    { label: 'Week 12', url: 'https://www.waxobe.com/_files/ugd/05e9fd_6185ed54170243678de8eb425a91331d.pdf' },
  ],
};

export const EVENT_RESULTS: EventResult[] = [
  {
    name: 'Lancaster 660 - 11/22/2026',
    date: '2026-11-22',
    category: 'Lancaster / Vegas',
    format: 'PDF',
    url: 'https://www.waxobe.com/_files/ugd/05e9fd_02f0493fa1b9419ab5d63393daf7b203.pdf',
  },
  {
    name: 'Vegas 450',
    date: '2026-10-04',
    category: 'Lancaster / Vegas',
    format: 'PDF',
    url: 'https://www.waxobe.com/_files/ugd/05e9fd_0042f41e69f94843bac950784178be1c.pdf',
  },
  {
    name: '2026 Waxobe Club Championships',
    date: '2026-09-05',
    category: 'Club Championship',
    format: 'PDF',
    url: 'https://www.waxobe.com/_files/ugd/05e9fd_d230ed3d1b914139a57af80e703e4529.pdf',
    featured: true,
  },
  {
    name: 'NFAA 300',
    date: '2026-03-01',
    category: 'NFAA / State',
    format: 'PDF',
    url: 'https://www.waxobe.com/_files/ugd/05e9fd_ef77d3fa97f746a6a0b84224e14d0c40.pdf',
  },
  {
    name: 'NFAA 300',
    date: '2026-02-08',
    category: 'NFAA / State',
    format: 'PDF',
    url: 'https://www.waxobe.com/_files/ugd/05e9fd_8a394d5b4f384d7f993096c9ffbf3891.pdf',
  },
  {
    name: 'Lancaster 660 - 12/07/2025',
    date: '2025-12-07',
    category: 'Lancaster / Vegas',
    format: 'PDF',
    url: 'https://www.waxobe.com/_files/ugd/05e9fd_fa6ee11c03674375bb4b83716ab8237b.pdf',
  },
  {
    name: 'Lancaster 660 - 11/30/2025',
    date: '2025-11-23',
    category: 'Lancaster / Vegas',
    format: 'PDF',
    url: 'https://www.waxobe.com/_files/ugd/05e9fd_a56454e001614221b0e40f32cc89f1cb.pdf',
  },
  {
    name: '2025 Waxobe Club Championship',
    date: '2025-09-01',
    category: 'Club Championship',
    format: 'PDF',
    url: 'https://www.waxobe.com/_files/ugd/05e9fd_64e19f9695594171b2b05a799bc931c6.pdf',
  },
  {
    name: '2024 Waxobe Club Championship',
    date: '2024-09-01',
    category: 'Club Championship',
    format: 'PDF',
    url: 'https://www.waxobe.com/_files/ugd/05e9fd_a0f01ebdab604bcf88e69f3029195c30.pdf',
  },
  {
    name: 'NJSFAA Marked 3D Championship Results',
    date: '2024-08-25',
    category: 'NFAA / State',
    format: 'PDF',
    url: 'https://www.waxobe.com/_files/ugd/05e9fd_3b6a868d09904751ad6e7caaf7a90184.pdf',
  },
  {
    name: '2023 Waxobe Club Championships',
    date: '2023-09-03',
    category: 'Club Championship',
    format: 'XLSX',
    url: 'https://www.waxobe.com/_files/ugd/05e9fd_5a659442755d4c02a4124baa3858b161.xlsx?dn=2023%2520Waxobe%2520Club%2520Championships%2520Spread%2520Sheet.xlsx',
  },
  {
    name: 'NJSFAA Indoor Championships',
    date: '2023-03-20',
    category: 'NFAA / State',
    format: 'XLSX',
    url: 'https://www.waxobe.com/_files/ugd/05e9fd_5c59bbbba5164eecbfa7d6de3e07820d.xlsx?dn=20023%2520NJSFAA%2520%2520Indoor%2520States%2520results%2520For%2520All.xlsx',
  },
];

export const WEEKLY_CADENCE = [
  {
    day: '2nd Monday Monthly',
    time: '6:30 PM',
    event: 'Club Membership Meeting',
    access: 'Members & Applicants',
    notes: 'Required attendance for membership readings, votes, and club business.',
  },
  {
    day: 'Tuesdays (Jan – Mar)',
    time: '7:00 PM',
    event: 'Trophy League',
    access: '$5 Members / $10 Non-Members',
    notes: '2-shooter teams · 300 round at 20 yards · 80% handicap.',
  },
  {
    day: 'Wednesdays',
    time: '7:00 PM (Winter) / 6:00 PM (Spring–Summer)',
    event: 'Traditional League',
    access: '$5 / week',
    notes: 'Traditional equipment only (indoor winter, outdoor spring/summer).',
  },
  {
    day: 'Fridays',
    time: 'Arrive 6:30 PM · Shoot 7:00 – 9:00 PM',
    event: 'Friday Night Shoots',
    access: '$10 Adults / $5 Youth & College · Pre-register',
    notes: 'Public beginner instruction & equipment provided (30-archer cap).',
  },
  {
    day: 'Saturdays (Sep – Dec)',
    time: '11:00 AM',
    event: 'Jersey Girls League',
    access: '$70 Season (by Week 3)',
    notes: '16-week female handicap league · Vegas 300 format.',
  },
  {
    day: 'Daily (24/7)',
    time: 'Anytime',
    event: 'Member Range Access',
    access: 'Active Club Members',
    notes: 'Full access to indoor 20-lane hall, 28-target outdoor field & 3D courses, and workshop.',
  },
];

export const MEMBERSHIP_STEPS = [
  {
    step: '01',
    title: 'Download & Complete Forms',
    detail:
      'Download and fill out the Membership Application and the Waxobe Club Waiver from the Document Library below.',
  },
  {
    step: '02',
    title: 'Submit Application & Payment',
    detail:
      'Bring your forms with payment for dues and initiation (check preferred) to a club meeting on the 2nd Monday of the month at 6:30 PM, or mail to WA-XO-BE ARCHERS, P.O. BOX 547, JACKSON, N.J. 08527 at least 2 days prior to the meeting.',
  },
  {
    step: '03',
    title: 'First Reading, Sponsor & Orientation',
    detail:
      'Meeting attendance is mandatory (two-meeting process). A club sponsor is required—if you do not have one, a sponsor will be assigned during your first reading. After the first meeting and safety orientation, you gain full outdoor range access and indoor access whenever at least one full member is present.',
  },
  {
    step: '04',
    title: 'Second Meeting & Full 24/7 Access',
    detail:
      'Attend the following monthly meeting for the final member vote. Once accepted and dues are settled, you receive full 24/7 access to the indoor range, outdoor field & 3D courses, and club workshop.',
  },
];

export const MEMBERSHIP_RATES: MembershipTier[] = [
  {
    tier: 'Adult Membership',
    initiationFee: '$106.60',
    annualDues: '$160.00',
    details: 'Full individual 24/7 access to indoor, outdoor field, 3D ranges, and workbench.',
  },
  {
    tier: 'Family Membership',
    initiationFee: '$106.60 (Head of Household Only)',
    annualDues: '$160.00 + $26.65 (spouse) + $10.66 (per add’l active member)',
    details: 'Covers head of household, spouse, and active household family members.',
  },
  {
    tier: 'Junior Membership',
    initiationFee: 'Waived',
    annualDues: '$53.30',
    details: 'Youth archers. Guardian supervision and meeting requirements apply per club bylaws.',
  },
  {
    tier: 'College Students',
    initiationFee: '$100.00 (Deferred until graduation)',
    annualDues: '$53.30',
    details: 'Valid college enrollment required; initiation fee deferred until graduation.',
  },
];

export const CLUB_DOCUMENTS: ClubDocument[] = [
  {
    title: 'Membership Application (Current Year)',
    description: 'Official application form required for first-reading submission in person or by mail.',
    format: 'PDF',
    url: 'https://www.waxobe.com/_files/ugd/05e9fd_9ba5cf02536d453a94e3c84ec0c0b425.pdf',
  },
  {
    title: 'Membership Application (Document Library Copy)',
    description: 'Archival copy linked in the WA-XO-BE public Document Library.',
    format: 'PDF',
    url: 'https://www.waxobe.com/_files/ugd/05e9fd_c1a46dc1710a4aeb8714ebe02507252e.pdf',
  },
  {
    title: 'Waxobe Club Waiver',
    description: 'Mandatory liability waiver required alongside your membership application.',
    format: 'PDF',
    url: 'https://www.waxobe.com/_files/ugd/05e9fd_ffa3407cfd0a4943ac0317c276dc0aaf.pdf',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'My child is interested in archery, or I want instruction—what steps should I take?',
    answer:
      'There are three great options: (1) Attend a Friday Night Shoot ($5 kids / $10 adults) where equipment is provided free and certified instructors teach safety and fundamentals; (2) Enroll your child in the USA Archery JOAD (Junior Olympic Archery Development) program at Wa-Xo-Be for ages 8–20; or (3) Become a club member (two-meeting process, own equipment required) to access club coaches.',
    actionLabel: 'See Friday Night Shoots',
    actionTarget: '#programs',
  },
  {
    question: 'Can I come by and see what the club has to offer?',
    answer:
      'Yes. You can stop by on Friday nights between 6:30 PM and 9:00 PM to talk with members and see the building. If there are cars in the parking lot, feel free to knock on the door.',
    actionLabel: 'Get Directions',
    actionTarget:
      "https://www.google.com/maps/dir/''/53+Major+Rd,+Monmouth+Junction,+NJ+08852/@40.399602,-74.6155314,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x89c3c32a58b7caa9:0x3f9a115a7ca8d184!2m2!1d-74.5454915!2d40.3996231",
    isExternal: true,
  },
  {
    question: 'Can I bring my Girl Scout or Boy Scout group for a session?',
    answer:
      'Yes! Scout groups and work team-building sessions can be scheduled separately from Friday Night Shoots by emailing Bill Ward at wwatcrd@aol.com.',
    actionLabel: 'Email Bill Ward',
    actionTarget: 'mailto:wwatcrd@aol.com',
    isExternal: true,
  },
  {
    question: 'Can I bring a group for a get-together or birthday party?',
    answer:
      'We are only open to the public on Friday nights. If you schedule a group on one of those nights (subject to the 30-person cap and pre-registration), you may bring food, decorations, and other items. For dedicated private group sessions, reach out to Bill Ward at wwatcrd@aol.com.',
  },
  {
    question: 'Can I rent equipment?',
    answer:
      'Equipment is only provided during Friday Night Shoots (free of charge with admission). Members and members’ guests must use their own equipment at all other times.',
  },
  {
    question: 'Can broadheads be used on the ranges?',
    answer:
      'Only outside on the designated broadhead side of the outdoor practice range. Broadheads are never permitted on the indoor range or standard field/3D targets.',
  },
  {
    question: 'Can you use a crossbow on the ranges?',
    answer:
      'Yes, after becoming a club member. You must first complete certification with a crossbow coach, who will issue a sticker to place on your membership badge.',
  },
];
