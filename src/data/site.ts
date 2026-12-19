export const SITE = {
  name: 'Suman Baral',
  url: 'https://sumanbaral.com',
  bio: 'Tech entrepreneur, AI trainer, and data and GIS specialist in Nepal. Founder of I.STEM Lab.',
  location: 'Lalitpur, Nepal',
  linkedin: 'https://www.linkedin.com/in/sumanbaral/',
  email: 'shumanbaral@gmail.com',
  // Forms open the visitor's email app or WhatsApp with the message ready (no server needed).
  whatsapp: '9779841017872',
  lastUpdated: '19 Dec 2026',
};

export const nav = [
  { label: 'Ventures', href: '/ventures' },
  { label: 'AI Training', href: '/ai-training' },
  { label: 'Data', href: '/data' },
  { label: 'Geospatial', href: '/geospatial' },
  { label: 'Projects', href: '/projects' },
  { label: 'Insights', href: '/insights' },
  { label: 'About', href: '/about' },
];

export const footerCols = [
  { title: 'Work', links: [
    { label: 'Ventures', href: '/ventures' },
    { label: 'AI Training', href: '/ai-training' },
    { label: 'Data and Analytics', href: '/data' },
    { label: 'Geospatial and GIS', href: '/geospatial' },
  ]},
  { title: 'Learn', links: [
    { label: 'Insights', href: '/insights' },
    { label: 'Projects', href: '/projects' },
    { label: 'Training Record', href: '/trainings' },
    { label: 'Research and Teaching', href: '/research' },
    { label: 'FAQ', href: '/faq' },
  ]},
  { title: 'Connect', links: [
    { label: 'Contact', href: '/contact' },
    { label: 'Share an Idea', href: '/ideas' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sumanbaral/' },
  ]},
  { title: 'Legal', links: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Use', href: '/terms' },
  ]},
];

export const stats = [
  { figure: '100+', label: 'trainings delivered since 2016' },
  { figure: '12+', label: 'years in data and technology' },
  { figure: '10+', label: 'organizations worked with' },
  { figure: '5×', label: 'team efficiency by AI piloting and scaling' },
];

export const clients = [
  'British Embassy Kathmandu', 'One Heart Worldwide', 'Trekking Agencies’ Association of Nepal',
  'SOTTO Nepal', 'Kathmandu Forestry College', 'Habitat for Humanity', 'World Food Programme', 'World Bank',
];

export const clientLogos = [
  { name: 'World Food Programme', src: '/images/logos/wfp.svg', w: 276, h: 280 },
  { name: 'World Bank Group', src: '/images/logos/world-bank.svg', w: 400, h: 78 },
  { name: 'Habitat for Humanity', src: '/images/logos/habitat.svg', w: 800, h: 287 },
  { name: 'RIMES', src: '/images/logos/rimes.png', w: 115, h: 121 },
  { name: 'Government of Nepal', src: '/images/logos/gov-nepal.svg', w: 1500, h: 1266 },
  { name: 'Kathmandu University', src: '/images/logos/ku.svg', w: 316, h: 316 },
];
export const clientsText = ['British Embassy', 'One Heart Worldwide', 'SOTTO Nepal', 'Kathmandu Forestry College', 'Trekking Agencies’ Association of Nepal'];

export const pillars = [
  { domain: 'venture', icon: 'rocket', title: 'Ventures', href: '/ventures', cta: 'Explore the ventures',
    text: 'Founder of I.STEM Lab since 2015, building AI-first products in travel, hospitality and reality capture.' },
  { domain: 'ai', icon: 'spark', title: 'AI Training for Leaders', href: '/ai-training', cta: 'Explore the training',
    text: 'Hands-on sessions for department heads and managers, built around your team’s own work.' },
  { domain: 'data', icon: 'bars', title: 'Data and Analytics', href: '/data', cta: 'See the systems',
    text: 'Monitoring systems, MIS and dashboards that turn scattered records into numbers you can trust.' },
  { domain: 'geo', icon: 'globe', title: 'Geospatial and GIS', href: '/geospatial', cta: 'See the maps',
    text: 'GIS and satellite analysis that shows where the risks are, and where help should go.' },
];

export const categories = {
  ai: 'AI at Work',
  data: 'Data',
  geospatial: 'Geospatial',
  ventures: 'Building Ventures',
} as const;
export type CategoryKey = keyof typeof categories;

export const categoryBlurbs: Record<CategoryKey, string> = {
  ai: 'Using AI in daily work, safe use of company data, AI planning for leaders.',
  data: 'Dashboards, data quality, monitoring systems, data for AI.',
  geospatial: 'GIS, remote sensing, hazard mapping, reality capture.',
  ventures: 'Lessons from building tech products and companies in Nepal.',
};

export const ventures = [
  { name: 'I.STEM Lab', logo: '/images/logos/ventures/istemlab.png', year: '2015', meta: 'Founder and CEO · Lalitpur · since 2015', href: 'https://istemlab.ai',
    text: 'I.STEM Lab is the technology company I founded in 2015. We build software, offer AI training and provide data services. We moved the whole company to AI-first work. Our team of 20+ now builds applications five times faster than before. I.STEM Lab is also where most of my other products start.' },
  { name: 'RCAAS.tech', logo: '/images/logos/ventures/rcaas.png', year: '2026', meta: 'Reality capture as a service', href: 'https://rcaas.tech',
    text: 'RCAAS.tech captures real places and turns them into immersive experiences: 3D models, virtual tours and AR. It helps businesses and destinations show a place before people arrive. Real places. Real stories. Real results.' },
  { name: 'Botspace.shop', logo: '/images/logos/ventures/botspace.png', year: '2026', meta: 'Chatbot platform', href: 'https://botspace.shop',
    text: 'Botspace.shop is a chatbot platform for travel agencies. It answers customers on Messenger, Instagram and WhatsApp, so enquiries get a reply at any hour and staff can focus on bookings.' },
  { name: 'Menukhoi', logo: '/images/logos/ventures/menukhoi.webp', year: '2026', meta: 'QR ordering for restaurants', href: 'https://menukhoi.com',
    text: 'Menukhoi is a QR menu and table ordering system for restaurants and cafes in Nepal. Guests scan the code on their table, order in as many rounds as they like and pay with the restaurant’s own Fonepay or eSewa QR. A waiter checks each round before it reaches the kitchen. Owners get a menu editor, table QR codes, staff and sales insights, and the free tier has no time limit.' },
  { name: 'bidmytrip.ai', logo: '/images/logos/ventures/bidmytrip.svg', year: '2025', meta: 'Travel marketplace · 2025–2026', href: 'https://bidmytrip.ai',
    text: 'bidmytrip.ai lets travellers compare packages from verified local agencies, bid for the best price and book trekking, tours and safaris in Nepal with confidence. I led the product from 2025 to 2026.' }
];

export const timeline = [
  ['2025–2026', 'Led bidmytrip.ai; Programme Policy Officer, World Food Programme'],
  ['2025', 'Land administration specialist, World Bank; AI trainings for TAAN, One Heart Worldwide and, through Abt Global, the British Embassy Kathmandu'],
  ['2024', 'GIS Specialist, RIMES; Senior Data Specialist, a bilateral organization’s Portfolio MEL'],
  ['2023', 'M.Sc. Geographic Information Science, University of Salzburg; generative AI training for Kathmandu Forestry College'],
  ['2019', 'Data-driven decision making session at Habitat for Humanity’s Asia-Pacific office, Manila'],
  ['2017', 'Presented web and mobile GIS for earthquake recovery at FIG Working Week, Helsinki'],
  ['2016', 'Joined Habitat for Humanity Nepal; began university teaching'],
  ['2015', 'Founded I.STEM Lab; presented research on disaster information mapping at the FIG–ISPRS workshop, Kathmandu'],
  ['2013', 'B.E. Geomatics Engineering, Kathmandu University; web map of human-wildlife conflict, supported by WWF Nepal'],
];

export const experience = [
  ['Founder and CEO', 'I.STEM Lab Pvt. Ltd., Lalitpur', '2015 – present'],
  ['Programme Policy Officer', 'World Food Programme (WFP), Kathmandu', 'Jul 2025 – May 2026'],
  ['Project Management and Land Administration Specialist', 'World Bank, Kathmandu', 'Jan – Dec 2025'],
  ['Survey Lead and Data Analyst (contract)', 'Scott Wilson Nepal, External Evaluation of MLRBP IV, remote from Kathmandu', 'Jan – Apr 2025'],
  ['Senior Data Specialist', 'Bilateral Organization’s Portfolio MEL Project, Abt Global, Kathmandu', 'Jan 2024 – Mar 2025'],
  ['GIS Specialist', 'Regional Integrated Multi-Hazard Early Warning System (RIMES), Bangkok', 'Apr 2024 – Jan 2025'],
  ['Senior Coordinator – PDMEAL and GIS', 'Habitat for Humanity Nepal, Lalitpur', 'Jun 2016 – Feb 2022'],
  ['Visiting Faculty', 'Kathmandu University, Nepal Open University, Pokhara University', '2016 – present'],
];

export const credentials = [
  'Founder and CEO, I.STEM Lab',
  'Visiting faculty: Kathmandu University, Nepal Open University, Pokhara University',
  'M.Sc. Geographic Information Science and Systems, Paris Lodron University of Salzburg',
  'B.E. Geomatics Engineering, Kathmandu University',
  'Competent Communicator, Toastmasters International',
  'Human-Centered Design, Acumen Academy and IDEO.org',
  'Storytelling for Change',
];

export const trainings = [
  ['2026', 'Digital Tourism Promotion and AI (2 trainings)', 'SOTTO Nepal'],
  ['2026', 'Meaningful Tourism and AI', 'Tourism leaders and professionals'],
  ['2025', 'Data and AI for Programmatic Data Analysis', 'British Embassy Kathmandu, through Abt Global'],
  ['2025', 'AI Literacy 101: From Prompts to Productivity', 'One Heart Worldwide'],
  ['2025', 'Digital Tourism Promotion and AI (2 trainings)', 'Trekking Agencies’ Association of Nepal (TAAN)'],
  ['2025', 'Digital Tourism Promotion and AI', 'TAAN Gandaki'],
  ['2023', 'Earth Minded Talk Series (guest talk)', 'Nami College, Nami Eco Club'],
  ['2023–2026', 'GIS and GPS for police officers', 'Police officers (ongoing since 2023)'],
  ['2023', 'Academic Research Using Generative AI', 'Kathmandu Forestry College faculty and graduate students'],
  ['2019', 'Data-Driven Decision Making', 'Habitat for Humanity Asia-Pacific Regional Office, Manila'],
  ['2016–2026', '50+ further sessions, including AI for HR Professionals', 'In-house training, mentoring and online courses'],
];

export type ProjectArea = 'Data' | 'Geospatial' | 'AI and products';
export const projects: { year: string; name: string; client: string; role: string; areas: ProjectArea[] }[] = [
  { year: '2025–2026', name: 'Digital food security monitoring system', client: 'World Food Programme', role: 'Led development; indicators and analytical frameworks', areas: ['Data'] },
  { year: '2025–2026', name: 'bidmytrip.ai', client: 'I.STEM Lab', role: 'Led the product', areas: ['AI and products'] },
  { year: '2025', name: 'Digital land administration', client: 'World Bank', role: 'Technical assistance for digital and decentralised land services', areas: ['Data', 'Geospatial'] },
  { year: '2024–2025', name: 'Programme MIS and data visualisation', client: 'Bilateral Organization’s Portfolio MEL, Abt Global', role: 'Led system development; data governance', areas: ['Data'] },
  { year: '2024–2025', name: 'Satark, central decision support system for disaster risk (BIPAD Portal)', client: 'RIMES, for the Government of Nepal', role: 'GIS Developer', areas: ['Geospatial'] },
  { year: '2024–2025', name: 'Spatial decision-support systems', client: 'RIMES', role: 'Systems for agriculture, disaster risk and transport', areas: ['Geospatial'] },
  { year: '2025', name: 'External Evaluation of MLRBP IV', client: 'Scott Wilson Nepal', role: 'Survey Lead and Data Analyst; led the socio-economic study, field teams and evaluation report', areas: ['Data'] },
  { year: '2026', name: 'Menukhoi', client: 'I.STEM Lab', role: 'QR menu and table ordering for restaurants in Nepal', areas: ['AI and products'] },
  { year: '2026', name: 'Botspace.shop', client: 'I.STEM Lab', role: 'Chatbot platform for travel agencies on Messenger, Instagram and WhatsApp', areas: ['AI and products'] },
  { year: 'After 2015', name: 'Web and mobile GIS for reconstruction', client: 'Habitat for Humanity Nepal', role: 'Mobile data collection and web GIS project management', areas: ['Geospatial'] },
  { year: '2016–2022', name: 'MEAL systems and process redesign', client: 'Habitat for Humanity Nepal', role: 'Monitoring systems; business processes rebuilt in Microsoft 365', areas: ['Data'] },
  { year: '2015', name: 'Location-based tweets for disaster information', client: 'Kathmandu University Geospatial Lab', role: 'Research prototype mapping hashtagged, location-tagged tweets', areas: ['Geospatial'] },
  { year: '2013', name: 'Interactive web map of human-wildlife conflict', client: 'WWF Nepal Hariyo Ban Program, Kathmandu University', role: 'Crowd-sourced web map fed by web forms, ODK and SMS', areas: ['Geospatial'] },
];

export const faq = [
  { group: 'About me', items: [
    ['Who are you?', 'I’m Suman Baral, a tech entrepreneur, AI trainer, data professional and geospatial specialist in Lalitpur, Nepal. I founded I.STEM Lab in 2015, have built data and GIS systems for WFP, the World Bank and a bilateral organization’s programmes, and have delivered 100+ trainings since 2016.'],
    ['What is I.STEM Lab?', 'I.STEM Lab is a technology company in Lalitpur, Nepal, which I founded in 2015. It works AI-first, builds AI-driven products, and offers AI training and data services. Moving to AI-first work made its application development five times faster.'],
    ['What ventures have you built?', 'I founded I.STEM Lab and work on RCAAS.tech (reality capture), Botspace.shop (a chatbot platform for travel agencies), Menukhoi (QR ordering for restaurants) and bidmytrip.ai.'],
  ]},
  { group: 'AI training', items: [
    ['What AI training do you offer for business leaders?', 'Leadership sessions, department workshops, one-to-one coaching and AI planning support. Each session uses participants’ own tasks, such as reports, marketing, HR and data analysis.'],
    ['Do participants need technical skills?', 'No. If you can write an email, you can take part. Sessions start with how AI tools work and why they make mistakes, then move to practice.'],
    ['Is it safe to put company data into AI tools?', 'Not always. Public information is fine in most tools. Internal documents belong only in approved business accounts. Personal, financial or confidential data should stay out of AI tools. Every training teaches this rule.'],
    ['How is this different from a general AI course?', 'I run a company that works with AI every day, and the sessions use your team’s real tasks. Participants keep a prompt guide and a checklist for checking AI output.'],
  ]},
  { group: 'Data and GIS', items: [
    ['What data services do you offer?', 'Monitoring systems, MIS, dashboards, indicators and data quality rules. Past work includes a food security monitoring system for WFP, a programme MIS for a bilateral organization’s portfolio in Nepal, and survey and data analysis for the external evaluation of MLRBP IV.'],
    ['What geospatial work do you do?', 'GIS and remote sensing analysis, hazard and suitability mapping, and spatial decision-support systems. I’ve worked with RIMES and the World Bank and publish peer-reviewed geospatial research.'],
  ]},
  { group: 'Practical details', items: [
    ['Can sessions be in Nepali?', 'Yes. I’m a native Nepali speaker and work in English, Nepali or both.'],
    ['Where do you work?', 'In person anywhere in Nepal, and online worldwide. I’m based in Lalitpur.'],
    ['Can I discuss a startup or tech idea with you?', 'Yes. Send a short outline through the Share an Idea page. I reply within five working days and suggest a call if there’s a fit.'],
    ['How do I get in touch?', 'Use the Contact page for training, data or GIS work, or the Share an Idea page for new ideas. I reply within two working days.'],
  ]},
];

export const gallery = [
  { src: '/images/photos/ai-training.webp', w: 900, h: 900, alt: 'Suman Baral teaching an AI Literacy 101 session to a room of participants.',
    meta: 'Training · 2025', title: 'AI Literacy 101',
    text: 'From Prompts to Productivity: a practical session for One Heart Worldwide, built around the team’s own tasks.' },
  { src: '/images/hero-suman.webp', w: 900, h: 900, alt: 'Portrait of Suman Baral in a traditional Nepali topi and a beige blazer.',
    meta: 'Lalitpur, Nepal', title: 'Founder, I.STEM Lab',
    text: 'I started I.STEM Lab in Lalitpur in 2015 and still lead it as CEO.' },
  { src: '/images/photos/police-training.webp', w: 1600, h: 1200, alt: 'Suman Baral teaching a GIS and GPS session to police personnel in a classroom.',
    meta: 'GIS training · since 2023', title: 'GIS and GPS for police',
    text: 'An introduction to GIS and GPS, how they are used and why they matter. I’ve trained police officers since 2023.' },
  { src: '/images/photos/students-group.webp', w: 1600, h: 1200, alt: 'Suman Baral with a large group of smiling students outside a brick building.',
    meta: 'Academia', title: 'With students',
    text: 'Teaching since 2016. Web GIS and geospatial technology at Nepali universities.' },
  { src: '/images/photos/nami-talk.webp', w: 1600, h: 721, alt: 'Suman Baral with students after the Earth Minded Talk Series at Nami College.',
    meta: 'Guest talk · May 2023', title: 'Earth Minded Talk Series',
    text: 'A guest talk with students at Nami College, hosted by the Nami Eco Club.' },
  { src: '/images/hero-family.webp', w: 600, h: 600, alt: 'Suman Baral outdoors with his family.',
    meta: 'Away from the desk', title: 'With family',
    text: 'The people I build and work for, outside the office.' },
  { src: '/images/photos/field-discussion.webp', w: 1280, h: 720, alt: 'A group sitting in a circle on the grass for a field discussion.',
    meta: 'Fieldwork', title: 'Discussion in the field',
    text: 'Talking a project through with the team, on site.' },
  { src: '/images/photos/data-dashboard.webp', w: 1400, h: 812, alt: 'District-level programme map dashboard for Nepal.',
    meta: 'Data and analytics', title: 'Bilateral organization\'s portfolio',
    text: 'A dashboard that shows how many programmes the portfolio runs in each district of Nepal.' },
  { src: '/images/photos/satark.webp', w: 1400, h: 714, alt: 'Satark, the central decision support system for disaster risk reduction and management in Nepal.',
    meta: 'Geospatial · GIS Developer', title: 'Satark decision support system',
    text: 'Nepal\'s central decision support system for disaster risk reduction, on the BIPAD Portal. I worked on it as GIS Developer while at RIMES.' },
  { src: '/images/photos/geo-map.webp', w: 1400, h: 891, alt: 'Map of Karnali Pradesh showing a food security vulnerability index. Seeded data that does not portray reality.',
    meta: 'Geospatial · seeded data', title: 'Food security vulnerability, Karnali',
    text: 'An index map by district. The data is seeded and does not portray reality.' },
];

export const sectors = [
  { name: 'Disaster risk reduction and response', icon: 'shield', text: 'The full cycle, from preparedness through response to rehabilitation, with Habitat for Humanity Nepal.' },
  { name: 'Shelter and housing', icon: 'home', text: 'Earthquake reconstruction tracked with web and mobile GIS at Habitat for Humanity Nepal.' },
  { name: 'Food security and nutrition', icon: 'leaf', text: 'A digital food security monitoring system for the World Food Programme, Nepal.' },
  { name: 'Academia', icon: 'cap', text: 'Visiting faculty at Kathmandu University, Nepal Open University and Pokhara University since 2016.' },
  { name: 'Land and governance', icon: 'landmark', text: 'Digital land administration for the World Bank and data governance for a bilateral organization’s portfolio.' },
  { name: 'Climate and early warning', icon: 'cloud', text: 'Spatial decision-support systems at RIMES for agriculture, disaster risk and transport.' },
  { name: 'Tourism and travel', icon: 'compass', text: 'AI and digital promotion training for TAAN and SOTTO Nepal, plus RCAAS.tech, Botspace.shop and bidmytrip.ai for destinations and travel agencies.' },
  { name: 'Hospitality and restaurants', icon: 'utensils', text: 'Menukhoi: QR menus, table ordering and Fonepay or eSewa payment for restaurants in Nepal.' },
  { name: 'Programme monitoring and evaluation', icon: 'check', text: 'MEAL systems, programme MIS and external evaluations for NGOs and donor-funded programmes.' },
];

export const capabilities = [
  { name: 'AI-first software', icon: 'code', text: 'I.STEM Lab builds software with AI every day. Application development there is five times faster.', from: 'I.STEM Lab' },
  { name: 'Reality capture', icon: 'cube', text: '3D models, virtual tours and AR that show a real place before people arrive.', from: 'RCAAS.tech' },
  { name: 'Conversational AI', icon: 'chat', text: 'Chatbots that answer customers on Messenger, Instagram and WhatsApp at any hour.', from: 'Botspace.shop' },
  { name: 'AI travel products', icon: 'plane', text: 'An AI-driven travel product, led from idea to market in 2025 to 2026.', from: 'bidmytrip.ai' },
  { name: 'QR ordering and payments', icon: 'qr', text: 'Guests scan, order and pay by Fonepay or eSewa QR, and staff check each order.', from: 'Menukhoi' },
  { name: 'AI training and data services', icon: 'cap', text: 'Practical AI training and data work for teams, offered through I.STEM Lab.', from: 'I.STEM Lab' },
];
