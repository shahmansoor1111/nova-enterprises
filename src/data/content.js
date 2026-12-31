// Edit this file to change text, contacts, services and blogs. Images live in public/img.
import { serviceImages, blogImages } from '../assets/images'
export const company = {
  name: 'Nova Enterprises', tagline: 'Innovative Advertising Solutions For a Brighter Tomorrow',
  about: `Nova Enterprises is a professional advertising company based in Peshawar, specializing in premium signage, architectural facades, ACP elevations, digital displays, and printing solutions.
We combine creative ideas, modern technology, and expert craftsmanship to deliver outstanding results. From design to installation, quality, precision, and perfection are at the heart of everything we do.`,
  mission: `At Nova Enterprises, our mission is to help businesses shine brighter in the market with our innovative advertising solutions. We strive to deliver exceptional quality, creativity, and customer service, building long-lasting relationships with our clients.`,
  vision: `Our vision is to become one of Pakistan’s leading and most trusted companies, recognized for delivering innovative designs, exceptional quality, and complete project solutions.

We aim to provide our clients with comprehensive solutions under one roof, including Interior Designing, Exterior Development, Front Elevation, Signage, Branding, and related services.

We are committed to excellence, innovation, superior finishing, and customer satisfaction, ensuring that every project is completed with perfection and delivers results beyond our clients’ expectations.`,
  values: ['Quality','Commitment','Creativity','Innovation','Teamwork','Customer Satisfaction'],
  ceo: 'Atta ur Rehman (Zeeshan khan)',
  ceoNote: `I’m Atta ur Rehman (Zeeshan Khan), CEO of Nova Enterprises. With a passion for innovative storytelling and a keen eye for detail, I lead our team of experts in crafting cutting-edge advertising solutions that captivate audiences and drive results. Our mission is to empower businesses to shine brighter in the market, and I'm dedicated to delivering exceptional quality, creativity, and customer satisfaction. Let's ignite your brand's potential together!`,
  email: 'novapublicity112@gmail.com', phone: '0310-1790888',
  facebook: 'https://www.facebook.com/nova112',
  address: 'Office No GS 21, Tajver Palace, back side of Suzuki Showroom, Chughal Pura, Ring Road, Peshawar',
  others: ['Interior and exterior','Neon signs','Signage solutions','Petrol pump signs']
}
export const team = [
  { role: 'CEO', name: company.ceo, phone: company.phone },
  { role: 'General Manager', name: 'Aftab Awan', phone: '0310-9840229' },
  { role: 'Managing Director', name: 'Nafees ur Rehman', phone: '0313-9745717' }
]
export const services = [
  { slug: 'acp-elevation', title: 'ACP Elevation',
    short: 'Aluminium composite panel fronts that give a building a clean new face.',
    intro: 'ACP cladding turns a plain or ageing frontage into a sharp, weather-resistant facade, with colour and panel layout chosen around your brand.',
    points: [['Design','Elevation concepts in solid, wood and metallic finishes.'],['Fabrication','Panels cut and folded to suit the structure.'],['Installation','Framing, fixing and finishing on site.']],
    gallery: serviceImages.acpElevation },
  { slug: 'smd-screens', title: 'SMD Screens',
    short: 'Bright LED video screens for storefronts, events and roadside advertising.',
    intro: 'SMD screens show video, offers and announcements that you can change whenever you like, indoors or outdoors.',
    points: [['Outdoor screens','Built for daylight visibility and weather.'],['Indoor and event walls','Sharp displays for halls, stages and shops.'],['Setup and service','Module mounting, wiring and maintenance.']],
    gallery: serviceImages.smdScreens },
  { slug: '3d-sign-boards', title: '3D Sign Boards',
    short: 'Raised, illuminated lettering that stays readable day and night.',
    intro: 'From glowing acrylic to polished steel, 3D letters give your name depth and presence.',
    points: [['Acrylic letters','Even, colourful face lighting.'],['SS letters','Stainless steel with a premium, rust-resistant finish.'],['MS letters','Sturdy mild steel, painted to your colour.'],['Channel letters','Deep-sided letters with internal LEDs.'],['Vacuum letters','Heat-formed shapes with a smooth, seamless face.']],
    gallery: serviceImages.signBoards3d },
  { slug: 'printing', title: 'Printing',
    short: 'Large-format printing for banners, stickers and displays.',
    intro: 'Rich colour at large sizes, for shopfronts, campaigns and interiors.',
    points: [['Flex and banners','Large promotional prints.'],['Vinyl and one-way vision','Window graphics you can see out through.'],['UV flatbed','Direct printing on rigid boards.']],
    gallery: serviceImages.printing },
  { slug: 'ss-ms-channel', title: 'SS & MS Channel',
    short: 'Deep 3D channel letters in stainless steel and mild steel for bold, long-lasting signage.',
    intro: 'SS and MS channel letters give hospitals, plazas, stadiums and shops a solid, raised name that can be lit or left as polished or painted metal.',
    points: [['SS channel','Stainless steel with a polished or brushed, rust-resistant finish.'],['MS channel','Strong mild steel, painted in your brand colour.'],['Lighting','Front-lit or backlit LED options.']],
    gallery: serviceImages.ssMsChannel },
  { slug: 'acrylic-letters', title: 'Acrylic Letters',
    short: 'Bright, colourful illuminated letters that make your name stand out day and night.',
    intro: 'Acrylic letters light up evenly and can be cut to almost any font, logo or colour, which suits restaurants, shops and offices.',
    points: [['Custom shapes','Your own font and logo, cut to size.'],['LED lighting','Even, vivid face lighting or a soft back glow.'],['Installation','Fitted on shopfronts, rooftops and interior walls.']],
    gallery: serviceImages.acrylicLetters },
  { slug: 'petrol-cng-pumps', title: 'Petrol and CNG Pump Canopies and Signages', cta: 'Pump Signage',
    short: 'Canopy fascias, pylon signs and dispenser signage for petrol and CNG stations.',
    intro: 'We brand fuel stations from the roadside to the dispenser, with canopy lettering, pylon signs and clear number boards.',
    points: [['Canopies','Fascia cladding with raised, illuminated lettering.'],['Pylon signs','Tall roadside signs with your name and facilities.'],['Station signage','Dispenser numbers, office and facility name boards.']],
    gallery: serviceImages.petrolPumps }
]
export const blogs = [
  { slug: 'planning-acp', cat: 'ACP Elevation', title: 'Planning an ACP elevation', image: blogImages.planningAcp,
    short: 'What to settle before the first panel goes up.',
    body: ['Start with clear photos and measurements of the frontage, including windows, pipes and AC units.','Pick two or three colours that match your branding, and decide where the signboard will sit so its wiring is planned early.','Ask which panel grade is being quoted. Fire-rated cores are worth discussing, especially for hospitals and taller buildings.'] },
  { slug: 'choosing-smd', cat: 'SMD Screens', title: 'Choosing an SMD screen', image: blogImages.choosingSmd,
    short: 'Viewing distance decides more than screen size does.',
    body: ['Pixel pitch is the gap between LEDs. Smaller pitch looks sharper up close and usually costs more.','Outdoor screens need higher brightness and weather protection than indoor ones.','Plan for power supply and rear access for repairs before fixing the location.'] },
  { slug: 'letter-types', cat: '3D Sign Boards', title: 'Acrylic, SS, MS, channel or vacuum letters?', image: blogImages.letterTypes,
    short: 'A quick guide to five kinds of 3D lettering.', extra: blogImages.letterExamples,
    body: ['Acrylic letters light evenly and suit bright, colourful shopfronts.','SS letters give a polished metallic look. MS letters are strong and economical but rely on good paint to resist rust.','Channel letters hold LEDs inside deep sides. Vacuum letters are heat-formed for a smooth, rounded face.'] }
]
