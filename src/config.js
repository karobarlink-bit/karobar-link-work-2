// Single place to change where every CTA on the page hands off to.
// Update these when the app or WhatsApp line changes — nothing else needs editing.
export const CONFIG = {
  links: {
    // Client booking / registration in the KarobarLink web app
    book: 'https://app.karobarlink.com/register/client',
    // Worker (ustaad) registration
    worker: 'https://app.karobarlink.com/register/candidate',
    // Business / office accounts
    business: 'https://app.karobarlink.com/register/business',
    // Main marketing site
    site: 'https://www.karobarlink.com',
  },
  // WhatsApp number in international format without "+" or spaces, e.g. '923001234567'.
  // Leave empty to hide every WhatsApp button (no dead links).
  whatsapp: '',
};

export const SERVICES = {
  electrician: { name: 'Electrician', from: 800, time: '30–90 min' },
  plumber: { name: 'Plumber', from: 700, time: '30–120 min' },
  ac: { name: 'AC Technician', from: 2500, time: '1–2 hours' },
  cctv: { name: 'CCTV Installation', from: 3500, time: '2–4 hours' },
  carpenter: { name: 'Carpenter', from: 1000, time: '1–3 hours' },
  painter: { name: 'Painter', from: 4500, time: '1–2 days' },
  geyser: { name: 'Geyser', from: null, time: null },
  solar: { name: 'Solar', from: null, time: null },
  ups: { name: 'UPS & Inverter', from: null, time: null },
  mason: { name: 'Mason', from: null, time: null },
  welder: { name: 'Welder', from: null, time: null },
  tiles: { name: 'Tiles', from: null, time: null },
  washing: { name: 'Washing Machine', from: null, time: null },
  fridge: { name: 'Fridge', from: null, time: null },
};

export const CITIES = {
  islamabad: { name: 'Islamabad', live: true },
  rawalpindi: { name: 'Rawalpindi', live: true },
  lahore: { name: 'Lahore', live: false, wave: 'Launching next' },
  karachi: { name: 'Karachi', live: false, wave: 'Launching next' },
  faisalabad: { name: 'Faisalabad', live: false, wave: 'Coming soon' },
  peshawar: { name: 'Peshawar', live: false, wave: 'Coming soon' },
  multan: { name: 'Multan', live: false, wave: 'Coming soon' },
  sialkot: { name: 'Sialkot', live: false, wave: 'Coming soon' },
};

// Areas where verified workers are active today.
export const LIVE_AREAS = {
  islamabad: ['E-11', 'F-10', 'F-11', 'G-9', 'G-10', 'G-11', 'G-12', 'G-13', 'G-14', 'G-15', 'H-13', 'I-8', 'I-10'],
  rawalpindi: ['DHA', 'Bahria Town', 'Saddar', 'Satellite Town', 'Chaklala', 'Westridge', 'Gulraiz'],
};
