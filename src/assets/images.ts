/**
 * ALL WEBSITE IMAGES ARE MANAGED HERE.
 *
 * The image files live in  public/img/
 * To change an image: put the new file in public/img/ and edit its file name below.
 */

/** Builds the address of a file in public/img/ */
const img = (file: string) => `/img/${file}`

/* ---------- Header ---------- */
export const brandImages = {
  logo: img('logo.jpg'),
}

/* ---------- Home ---------- */
export const homeImages = {
  heroDay: img('hero-building.jpg'),
  heroNight: img('hero-building-night.jpg'),
  signPreviewDay: img('building-day.jpg'),
  signPreviewNight: img('building-night.jpg'),

  /** Scrolling "recent work" strip */
  recentWork: [
    { src: img('services/ss-ms-channel/fashion-fever-angle.jpg'), title: 'Fashion Fever side view' },
     { src: img('services/acrylic-letters/jalil-kabab-house.jpg'), title: 'Jalil Kabab House' },
    { src: img('services/acrylic-letters/purrfect-pet-shop.jpg'), title: 'Purrfect Pet Shop' },
    { src: img('services/acrylic-letters/habibi-rooftop-sign.jpg'), title: 'Habibi rooftop sign' },
    { src: img('w16-11.jpg'), title: 'Khyber Real Estate' },
    { src: img('w16-30.jpg'), title: 'Arena arch' },
    { src: img('w16-41.jpg'), title: 'London Property Zone' },
    { src: img('services/acrylic-letters/khwanday-welcome-arch.jpg'), title: 'Welcome arch' },
    { src: img('services/ss-ms-channel/maqbool-sign-installation.jpg'), title: 'Maqbool sign installation' },
    { src: img('w16-43.jpg'), title: 'Lawcode Advisors' },
    { src: img('w16-40.jpg'), title: 'Light Speed Travel' },

  ],
}

/* ---------- About ---------- */
export const aboutImages = {
  building: img('services/acrylic-letters/habibi-rooftop-sign.jpg'),
}

/* ---------- Team ---------- */
export const teamImages = {
  ceo: img('ceo.png'),
}

/* ---------- Services (the last 3 of each list also show on Home and Services) ---------- */
export const serviceImages = {
  acpElevation: [
    { src: img('w15-11.jpg'), title: 'Cladding in progress' },
    { src: img('w15-12.jpg'), title: 'Front taking shape' },
    { src: img('w15-02.jpg'), title: 'Lit elevation at night' },
    { src: img('w15-03.jpg'), title: 'Completed hospital front' },
    { src: img('acp1.jpg'), title: 'Copper and charcoal concept' },
    { src: img('acp2.jpg'), title: 'Two-tone commercial concept' },
    { src: img('acp3.jpg'), title: 'Red and silver concept' },
    { src: img('acp4.jpg'), title: 'Wood-finish concept' },
  ],
  smdScreens: [
    { src: img('smd1.jpg'), title: 'Stage display' },
    { src: img('smd2.jpg'), title: 'Event backdrop' },
    { src: img('smd3.jpg'), title: 'Module assembly' },
    { src: img('smd4.jpg'), title: 'Roadside screen' },
  ],
  signBoards3d: [
    { src: img('w15-00.jpg'), title: 'Acrylic hospital sign' },
    { src: img('w15-14.jpg'), title: 'Laa’risha gold letters' },
    { src: img('w15-22.jpg'), title: 'Qahwah House' },
    { src: img('w15-24.jpg'), title: 'Infinity Solar' },
    { src: img('w15-21.jpg'), title: 'Pavilion flat metal letters' },
    { src: img('ss1.jpg'), title: 'Gold stainless letter' },
    { src: img('ch1.jpg'), title: 'Lit channel letter' },
    { src: img('ch2.jpg'), title: 'Mirror-edge letter' },
    { src: img('ch3.jpg'), title: 'Letters in the workshop' },
    { src: img('w15-33.jpg'), title: 'Shinwari' },
    { src: img('w16-33.jpg'), title: 'Equal Marketing' },
    { src: img('w16-44.jpg'), title: 'Backlit Urdu lettering' },
  ],
  printing: [
    { src: img('prn1.jpg'), title: 'Wide-format printer' },
    { src: img('prn2.jpg'), title: 'Large display print' },
    { src: img('prn3.jpg'), title: 'One-way vision sticker' },
    { src: img('prn4.jpg'), title: 'UV flatbed printer' },
  ],
  ssMsChannel: [
    { src: img('services/ss-ms-channel/frontier-corps-nursing-institute.jpg'), title: 'Frontier Corps Nursing Institute' },
    { src: img('services/ss-ms-channel/channel-letters-fabrication.jpg'), title: 'Letters in fabrication' },
    { src: img('services/ss-ms-channel/channel-letters-workshop.jpg'), title: 'Channel letters in the workshop' },
    { src: img('services/ss-ms-channel/letter-profiles-cutting.jpg'), title: 'Cut letter profiles' },
    { src: img('services/ss-ms-channel/khantainer-vertical-sign.jpg'), title: 'Khantainer vertical sign' },
    { src: img('services/ss-ms-channel/doctors-hostel.jpg'), title: 'Doctors Hostel' },
    { src: img('services/ss-ms-channel/emergency-night-sign.jpg'), title: 'Emergency sign at night' },
    { src: img('services/ss-ms-channel/out-patient-department-red.jpg'), title: 'Out Patient Department' },
    { src: img('services/ss-ms-channel/parking-out-night.jpg'), title: 'Parking Out at night' },
    { src: img('services/ss-ms-channel/sifwat-ghayur-hospital-installation.jpg'), title: 'Hospital sign installation' },
    { src: img('services/ss-ms-channel/parking-in-night.jpg'), title: 'Parking In at night' },
    { src: img('services/ss-ms-channel/oreal-center-building.jpg'), title: 'Oreal Center building' },
    { src: img('services/ss-ms-channel/out-patient-department-front.jpg'), title: 'OPD entrance lettering' },
    { src: img('services/ss-ms-channel/parking-in-entrance.jpg'), title: 'Parking entrance' },
    { src: img('services/ss-ms-channel/fabrics-emporium.jpg'), title: 'Fabrics Emporium' },
    { src: img('services/ss-ms-channel/emergency-letters-ready.jpg'), title: 'Emergency letters before fitting' },
    { src: img('services/ss-ms-channel/kidz-hospital-night.jpg'), title: 'Kidz Hospital' },
    { src: img('services/ss-ms-channel/maqbool-ice-cream-sign.jpg'), title: 'Maqbool Dairy Ice Cream' },
    { src: img('services/ss-ms-channel/maqbool-sign-installation.jpg'), title: 'Maqbool sign installation' },
    { src: img('services/ss-ms-channel/alyaar-rooftop-sign.jpg'), title: 'Alyaar rooftop sign' },
    { src: img('services/ss-ms-channel/cricket-stadium-closeup.jpg'), title: 'Cricket Stadium lettering' },
    { src: img('services/ss-ms-channel/fashion-fever-building.jpg'), title: 'Fashion Fever storefront' },
    { src: img('services/ss-ms-channel/opd-block-letters.jpg'), title: 'OPD block letters' },
    { src: img('services/ss-ms-channel/cricket-stadium-installation.jpg'), title: 'Stadium sign installation' },
    { src: img('services/ss-ms-channel/fashion-fever-angle.jpg'), title: 'Fashion Fever side view' },
    { src: img('services/ss-ms-channel/cricket-stadium-arch.jpg'), title: 'Stadium arch lettering' },
    { src: img('services/ss-ms-channel/cricket-stadium-front.jpg'), title: 'Stadium front elevation' },
    { src: img('services/ss-ms-channel/oreal-center-reception.jpg'), title: 'Oreal reception logo' },
    { src: img('services/ss-ms-channel/stadium-stand-c2.jpg'), title: 'Stadium stand C2' },
    { src: img('services/ss-ms-channel/hair-and-hair-salon.jpg'), title: 'Hair & Hair Salon' },
    { src: img('services/ss-ms-channel/bilal-sweets-bakers.jpg'), title: 'Bilal Sweets & Bakers' },
    { src: img('services/ss-ms-channel/sifwat-ghayur-letters.jpg'), title: 'Hospital letters before fitting' },
    { src: img('services/ss-ms-channel/cricket-stadium-exterior.jpg'), title: 'Stadium exterior' },
    { src: img('services/ss-ms-channel/stadium-stand-e1.jpg'), title: 'Stadium stand E1' },
    { src: img('services/ss-ms-channel/stadium-stand-d.jpg'), title: 'Stadium stand D' },
    { src: img('services/ss-ms-channel/sifwat-ghayur-hospital-board.jpg'), title: 'Sifwat Ghayur Hospital board' },
    { src: img('services/ss-ms-channel/stadium-stand-e2.jpg'), title: 'Stadium stand E2' },
    { src: img('services/ss-ms-channel/cold-flame-closeup.jpg'), title: 'Cold Flame close-up' },
    { src: img('services/ss-ms-channel/parking-in-steel-letters.jpg'), title: 'Parking In lettering' },
    { src: img('services/ss-ms-channel/glanz-beauty-salon.jpg'), title: 'Glanz Beauty Salon' },
    { src: img('services/ss-ms-channel/cold-flame-storefront.jpg'), title: 'Cold Flame storefront' },
    { src: img('services/ss-ms-channel/cricket-stadium-night.jpg'), title: 'Stadium sign at night' },
    { src: img('services/ss-ms-channel/oreal-center-lit-logo.jpg'), title: 'Oreal Center lit logo' },
  ],
  acrylicLetters: [
    { src: img('services/acrylic-letters/fuego-food-logo.jpg'), title: 'Fuego food logo' },
    { src: img('services/acrylic-letters/jans-vision-marketing.jpg'), title: 'Jans Vision Marketing' },
    { src: img('services/acrylic-letters/cross-roads-hotel-gate.jpg'), title: 'Cross Roads Hotel' },
    { src: img('services/acrylic-letters/fuego-red-glow.jpg'), title: 'Fuego night glow' },
    { src: img('services/acrylic-letters/khalifa-pharmacy-boards.jpg'), title: 'Khalifa Pharmacy boards' },
    { src: img('services/acrylic-letters/kunafa-by-ikhwan-board.jpg'), title: 'Kunafa by Ikhwan' },
    { src: img('services/acrylic-letters/roger-round-logo-night.jpg'), title: 'Roger round logo' },
    { src: img('services/acrylic-letters/kakakhel-shadi-hall.jpg'), title: 'Kakakhel Shadi Hall' },
    { src: img('services/acrylic-letters/freeze-auto-ac-parts.jpg'), title: 'Freeze Auto A/C Parts' },
    { src: img('services/acrylic-letters/drugs-testing-laboratory-board.jpg'), title: 'Drugs Testing Laboratory' },
    { src: img('services/acrylic-letters/haroons-cafe.jpg'), title: 'Haroon’s Cafe' },
    { src: img('services/acrylic-letters/maqbool-building-front.jpg'), title: 'Maqbool building front' },
    { src: img('services/acrylic-letters/roger-storefront.jpg'), title: 'Roger storefront' },
    { src: img('services/acrylic-letters/maqbool-letters-ready.jpg'), title: 'Maqbool letters before fitting' },
    { src: img('services/acrylic-letters/habibi-family-lounge.jpg'), title: 'Habibi Family Lounge' },
    { src: img('services/acrylic-letters/khwanday-welcome-arch.jpg'), title: 'Welcome arch' },
    { src: img('services/acrylic-letters/hashmi-platter-house-night.jpg'), title: 'Hashmi Platter House' },
    { src: img('services/acrylic-letters/kk-club-direction-sign.jpg'), title: 'KK Club direction sign' },
    { src: img('services/acrylic-letters/shinwari-bannu-restaurant-board.jpg'), title: 'Shinwari Bannu Restaurant' },
    { src: img('services/acrylic-letters/hashmi-platter-house-pole-sign.jpg'), title: 'Hashmi pole sign' },
    { src: img('services/acrylic-letters/abid-car-point.jpg'), title: 'Abid Car Point' },
    { src: img('services/acrylic-letters/roger-fascia-installation.jpg'), title: 'Roger sign installation' },
    { src: img('services/acrylic-letters/cecos-college-backlit.jpg'), title: 'CECOS College backlit logo' },
    { src: img('services/acrylic-letters/shahge-darbar.jpg'), title: 'Shahge Darbar' },
    { src: img('services/acrylic-letters/honest-group.jpg'), title: 'Honest Group' },
    { src: img('services/acrylic-letters/tandoz-smoke-and-grill.jpg'), title: 'Tandoz Smoke & Grill' },
    { src: img('services/acrylic-letters/exit-sign.jpg'), title: 'Exit sign' },
    { src: img('services/acrylic-letters/alyaar-luxury-direction-sign.jpg'), title: 'Alyaar Luxury direction sign' },
    { src: img('services/acrylic-letters/the-nook-cafe.jpg'), title: 'The Nook Café' },
    { src: img('services/acrylic-letters/chaupal-restaurant-rooftop.jpg'), title: 'Chaupal Restaurant rooftop' },
    { src: img('services/acrylic-letters/kaka-khel-gathering.jpg'), title: 'Kaka Khel Gathering' },
    { src: img('services/acrylic-letters/maqbool-glowing-letters.jpg'), title: 'Maqbool glowing letters' },
    { src: img('services/acrylic-letters/juice-bar.jpg'), title: 'Juice Bar' },
    { src: img('services/acrylic-letters/asim-walk-wheels.jpg'), title: 'Asim Walk Wheels' },
    { src: img('services/acrylic-letters/jalil-kabab-house.jpg'), title: 'Jalil Kabab House' },
    { src: img('services/acrylic-letters/purrfect-pet-shop.jpg'), title: 'Purrfect Pet Shop' },
    { src: img('services/acrylic-letters/habibi-rooftop-sign.jpg'), title: 'Habibi rooftop sign' },
  ],
}

/* ---------- Blogs ---------- */
export const blogImages = {
  planningAcp: img('w15-12.jpg'),
  choosingSmd: img('smd4.jpg'),
  letterTypes: img('w15-22.jpg'),
  /** Small gallery inside the lettering article */
  letterExamples: [img('ch2.jpg'), img('ss1.jpg'), img('w15-14.jpg'), img('w16-44.jpg')],
}

/* ---------- Footer ---------- */
export const footerImages = {
  background: img('nova-footer.png'),
}
