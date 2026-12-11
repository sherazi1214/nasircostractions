// All website copy lives here so it can be updated without touching components.
// Facts below come from the official Company Profile PDF and the PTV performance certificate.

export const company = {
  name: 'Nasir Hayat Construction Co.',
  short: 'Nasir Hayat',
  tagline: 'Building the Future of Hospitality',
  founded: 2017,
  foundedLong: '23 May 2017',
  phone: '+92 321 8556178',
  phoneHref: 'tel:+923218556178',
  whatsappNumber: '923218556178', // digits only, international format
  address: '4th Floor, Comsats Technology Park, opp. Radio Pakistan, Shahrah-e-Jamhuriyat, G-5/2, Islamabad',
  city: 'Islamabad',
  pecLicense: 'C4 / 13010',
  pecCategory: 'C4',
  ntn: '8212896-0'
};

export const whatsappLink = (text?: string) =>
  `https://wa.me/${company.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  'Comsats Technology Park, Shahrah-e-Jamhuriyat, G-5/2, Islamabad'
)}`;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' }
];

// Use *asterisks* to highlight a word in orange.
export const slides = [
  {
    image: '/images/hero-engineer.jpg',
    alt: 'Site engineer in front of a modern building under construction',
    label: 'Construction',
    tag: 'Building the future of hospitality',
    title: 'Build a Better *Tomorrow* Together',
    copy: 'A PEC-licensed construction and finishing contractor in Islamabad — delivering safe, compliant and on-time projects for public and private clients.',
    cta: { label: 'Explore our services', href: '/services' }
  },
  {
    image: '/images/projects/executive-office.jpg',
    alt: 'Finished executive office with warm lighting and feature wall',
    label: 'Interiors',
    tag: 'Interiors & fit-out',
    title: 'Spaces finished *to perfection*',
    copy: 'Premium ceilings, flooring, joinery, façades and MEP terminations — handed over clean, safe and ready for use.',
    cta: { label: 'See our work', href: '/gallery' }
  },
  {
    image: '/images/projects/boardroom.jpg',
    alt: 'Boardroom with custom ceiling and wall panelling',
    label: 'PTV work',
    tag: 'Trusted by public institutions',
    title: 'PKR 722M+ delivered *for PTV*',
    copy: 'Four major work orders at Pakistan Television Corporation — every one completed 100% and certified satisfactory by the employer.',
    cta: { label: 'View projects', href: '/projects' }
  }
];

export const stats = [
  { icon: 'banknote', value: 'PKR 722.9M', label: 'Work orders completed for PTV' },
  { icon: 'check', value: '4 of 4', label: 'Major projects finished at 100%' },
  { icon: 'shield', value: 'PEC C4', label: 'Licensed contractor, FBR & PRA registered' },
  { icon: 'calendar', value: `${new Date().getFullYear() - company.founded}+ years`, label: 'Building in Pakistan since 2017' }
] as const;

export const aboutPoints = [
  'PEC-licensed (C4) and FBR-compliant',
  'Method statements & inspection plans on every job',
  'Qualified engineers and trained supervisors',
  'Transparent reporting and realistic schedules'
];

export const ceoQuote = {
  text: 'Build with honesty, deliver with discipline, and leave every client better served than when we first met.',
  by: 'Chief Executive Officer',
  org: 'Nasir Hayat Construction Co.'
};

export const services = [
  { icon: 'building', title: 'Building Construction & Finishing', desc: 'Core-and-shell to final handover — masonry, plastering, flooring, ceilings, façades and paint, built right first time.' },
  { icon: 'sofa', title: 'Interior Fit-out & Joinery', desc: 'Offices, lounges and boardrooms with custom carpentry, feature walls, lighting and premium surface finishes.' },
  { icon: 'hammer', title: 'Renovation & Structural Repair', desc: 'Upgrading and strengthening existing buildings — structural repairs, retrofits and full-floor renovations.' },
  { icon: 'zap', title: 'Electrical, MEP & HVAC', desc: 'Lighting, low-voltage, plumbing, fire protection and air-conditioning installed and commissioned to spec.' },
  { icon: 'droplets', title: 'Waterproofing & Roofing', desc: 'Roof waterproofing, insulation and protective coatings that keep structures dry and durable.' },
  { icon: 'factory', title: 'Steel Fabrication & Erection', desc: 'Structural and light-gauge steel, aluminium and stainless works — fabricated, blasted, coated and erected.' },
  { icon: 'route', title: 'Roads, Drainage & External Works', desc: 'Storm-water systems, water supply and storage, pavements and site development for institutions and communities.' },
  { icon: 'sun', title: 'Solar & Renewable Energy', desc: 'Rooftop and ground-mount solar installations with protection schemes and monitoring.' },
  { icon: 'clipboard', title: 'Project Management & Design-Build', desc: 'Single-point responsibility: preconstruction, general contracting, design-build and on-site coordination.' }
];

export const capabilities = {
  construction: [
    'Construction Execution', 'Preconstruction Services', 'Project Management', 'General Contracting', 'Design-Build',
    'Civil Engineering', 'Mechanical & Electrical Services', 'Site Preparation', 'Foundation Work', 'Masonry Work',
    'Structural Strengthening & Repair', 'Fit-out & Interiors', 'Carpentry & Joinery', 'Plumbing & Piping Systems',
    'Electrical Installations', 'HVAC Systems', 'Fire Protection Systems', 'Roofing & Waterproofing', 'Insulation Services',
    'Painting & Coating', 'Landscaping & Site Development', 'Road & Pavement Construction', 'Renewable Energy (Solar, Wind)',
    'Industrial Construction', 'Demolition Services', 'Waste Management & Recycling', 'Environmental Remediation',
    'Quality Control & Assurance', 'Risk Management', 'Safety Audits & Training', 'Logistics & Supply Chain',
    'Temporary Structures & Scaffolding', 'Prefabrication Services', 'Technology Integration & Automation',
    'Asset Management & Maintenance', 'Emergency Response & Recovery', 'Compliance & Regulatory Consulting',
    'Lean Construction Practices', 'Equipment, Tool & Fleet Services'
  ],
  fabrication: [
    'Steel Fabrication', 'Structural Steel', 'Metal Fabrication', 'Pipe Fabrication', 'Plate Fabrication', 'Custom Metal Work',
    'Sheet Metal', 'Aluminium Fabrication', 'Stainless Steel', 'Welding & Assembly', 'Heavy Steel', 'Light Gauge Steel',
    'Steel Erection & Installation', 'Pressure Vessels', 'Tank Fabrication', 'Ductwork', 'Boiler Fabrication',
    'Precast Concrete', 'Rebar Fabrication & Bending', 'Mechanical Components', 'Machinery Parts', 'Precision Fabrication',
    'Metal Cutting & Shaping', 'CNC Machining', 'Laser Cutting', 'Water Jet Cutting', 'Plasma Cutting', 'Pipe Spooling',
    'Inspection & Testing', 'Heat Treatment & Stress Relieving', 'Surface Preparation & Coating', 'Blast & Paint',
    'Galvanizing & Corrosion Protection', 'Modular Fabrication', 'Off-site Fabrication', 'On-site Fabrication & Modification',
    'Industrial Projects', 'Commercial Projects', 'Residential Projects', 'Emergency Repair Services'
  ]
};

export const projects = [
  {
    no: '01',
    client: 'PTV RBS Mirpur',
    title: 'Rehabilitation, Upgradation & Capacity Enhancement',
    scope: 'Structural, architectural and site development works.',
    value: 198.49,
    period: 'Apr – Aug 2023'
  },
  {
    no: '02',
    client: 'PTV News, Islamabad',
    title: 'Renovation & Upgradation of the G+4 Building',
    scope: 'Structural repairs, masonry, plastering, flooring, ceiling works, surface finishing and painting.',
    value: 185.99,
    period: 'Feb – May 2023'
  },
  {
    no: '03',
    client: 'PTV Head Office, Islamabad',
    title: 'Advanced Storm Water Management System',
    scope: 'Hydraulic subsurface drainage network, water disposal mechanisms and external development.',
    value: 175.47,
    period: 'Apr – Jul 2023'
  },
  {
    no: '04',
    client: 'PTV Regional Office, Quetta',
    title: 'Water Supply & Storage Infrastructure',
    scope: 'Overhead and underground storage, filtration, pumping, pipe network and associated civil works.',
    value: 162.98,
    period: 'Mar – Jul 2023'
  }
];

export const projectsTotal = '722.93';

export const gallery = [
  { src: '/images/projects/world-map-lounge.jpg', w: 976, h: 1464, caption: 'Lounge with illuminated world-map feature' },
  { src: '/images/projects/executive-office.jpg', w: 1491, h: 952, caption: 'Executive office' },
  { src: '/images/projects/map-wall.jpg', w: 996, h: 1442, caption: 'Feature wall with backlit map' },
  { src: '/images/projects/boardroom.jpg', w: 1500, h: 908, caption: 'Boardroom with custom ceiling' },
  { src: '/images/projects/corridor.jpg', w: 1008, h: 1460, caption: 'Finished corridor with polished flooring' },
  { src: '/images/projects/reception-lounge.jpg', w: 976, h: 1464, caption: 'Reception lounge' },
  { src: '/images/projects/lounge-lighting.jpg', w: 968, h: 1466, caption: 'Lounge with accent lighting' },
  { src: '/images/projects/guest-lounge.jpg', w: 1472, h: 898, caption: 'Guest lounge' },
  { src: '/images/projects/washroom-executive.jpg', w: 994, h: 1434, caption: 'Executive washroom' },
  { src: '/images/projects/feature-wall.jpg', w: 952, h: 1406, caption: 'Panelled feature wall' },
  { src: '/images/projects/green-corridor.jpg', w: 997, h: 1462, caption: 'Corridor with green wall' },
  { src: '/images/projects/seating-area.jpg', w: 1500, h: 854, caption: 'Seating area' },
  { src: '/images/projects/lounge-art.jpg', w: 1494, h: 931, caption: 'Lounge with artwork' },
  { src: '/images/projects/waiting-lounge.jpg', w: 966, h: 1370, caption: 'Waiting lounge' },
  { src: '/images/projects/staircase-feature.jpg', w: 946, h: 1399, caption: 'Staircase and gallery wall' },
  { src: '/images/projects/washroom.jpg', w: 929, h: 1413, caption: 'Washroom finishing' }
];

export const sectors = [
  { icon: 'home', title: 'Residential & Communities', desc: 'Apartments, villas, townhouses and planned communities with roads, drainage and amenities.' },
  { icon: 'store', title: 'Commercial & Mixed-Use', desc: 'Office buildings, retail developments and multi-purpose towers with efficient MEP.' },
  { icon: 'landmark', title: 'Public & Institutional', desc: 'Broadcasting facilities, schools, colleges, clinics, mosques and monuments.' },
  { icon: 'factory', title: 'Industrial & Manufacturing', desc: 'FMCG plants, paper mills and textile facilities with hygienic, durable finishes.' },
  { icon: 'route', title: 'Infrastructure & Utilities', desc: 'Roads, culverts, water supply, wastewater, pumping stations and flood protection.' },
  { icon: 'sun', title: 'Technology & Energy', desc: 'Data centres, tech hubs and rooftop or ground-mount solar systems.' }
];

export const credentials = [
  { icon: 'award', title: 'Pakistan Engineering Council', big: `Category ${company.pecCategory}`, note: `Licence No. ${company.pecLicense}`, sub: 'Registered since 23 May 2017' },
  { icon: 'file', title: 'Federal Board of Revenue', big: 'FBR Registered', note: `NTN ${company.ntn}`, sub: 'Fully tax-compliant' },
  { icon: 'landmark', title: 'Punjab Revenue Authority', big: 'PRA Registered', note: 'Registered with PRA', sub: 'Documents available on request' }
];

export const qhse = [
  { icon: 'hardhat', title: 'Zero-harm safety', desc: 'Every worker and subcontractor has the authority — and obligation — to stop unsafe work, without fear of reprisal.' },
  { icon: 'check', title: 'Right first time', desc: 'Method statements, ITPs and hold-point inspections target 98%+ first-pass inspections.' },
  { icon: 'package', title: 'Traceable materials', desc: 'Materials come from approved vendors with MIR/MTC verification and calibrated tools.' },
  { icon: 'leaf', title: 'Responsible sites', desc: 'Dust, noise and waste controls, spill prevention and lawful disposal on every project.' }
];

export const process = [
  { no: '01', title: 'Listen & survey', desc: 'We start with your goals, drawings and site conditions, then agree scope and budget.' },
  { no: '02', title: 'Plan & approve', desc: 'Baseline schedule, risk register, method statements and inspection & test plans before work starts.' },
  { no: '03', title: 'Build with control', desc: 'Skilled crews, toolbox talks, daily work packs and documented inspections at every milestone.' },
  { no: '04', title: 'Handover & support', desc: 'Joint walkthrough, snag closure, handover dossier and responsive after-completion support.' }
];

export const serviceOptions = [
  'Building construction & finishing',
  'Interior fit-out & joinery',
  'Renovation & structural repair',
  'Electrical, MEP & HVAC',
  'Waterproofing & roofing',
  'Steel fabrication',
  'Roads, drainage & external works',
  'Solar & renewable energy',
  'Something else'
];
