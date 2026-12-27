// Shared client helpers: API fetch, icons, toast, formatting, charts.
"use strict";

// ── API ──────────────────────────────────────────────────────────
async function api(method, url, body) {
  const opts = { method, headers: {} };
  if (body !== undefined) {
    opts.headers["Content-Type"] = "application/json";
    opts.body = JSON.stringify(body);
  }
  const res = await fetch(url, opts);
  let data = null;
  try { data = await res.json(); } catch { /* no body */ }
  if (!res.ok) {
    const err = new Error((data && data.error) || `Request failed (${res.status})`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

// ── icons (lucide-style, stroke 2) ──────────────────────────────
function icon(name, size = 20) {
  const paths = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    stethoscope: '<path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/>',
    activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    syringe: '<path d="m18 2 4 4"/><path d="m17 7 3-3"/><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"/><path d="m9 11 4 4"/><path d="m5 19-3 3"/><path d="m14 4 6 6"/>',
    pill: '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>',
    chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    chevR: '<path d="m9 18 6-6-6-6"/>',
    chevL: '<path d="m15 18-6-6 6-6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    printer: '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    share: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/>',
    copy: '<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    scale: '<path d="M12 3v18"/><path d="M5 7l7-4 7 4"/><path d="m5 7-3 7a4.2 4.2 0 0 0 6 0L5 7"/><path d="m19 7-3 7a4.2 4.2 0 0 0 6 0l-3-7"/><path d="M8 21h8"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6M9 16h4"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    edit: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>',
    key: '<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4"/>',
    back: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M8 13h8M8 17h5"/>',
    sparkle: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.287 1.288L3 12l5.8 1.9a2 2 0 0 1 1.288 1.287L12 21l1.9-5.8a2 2 0 0 1 1.287-1.288L21 12l-5.8-1.9a2 2 0 0 1-1.288-1.287Z"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    droplet: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    whatsapp: '<path d="M3 21l1.65-4.8A8.5 8.5 0 1 1 8 19.35L3 21z"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/>',
    trend: '<path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/>',
    layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1 1 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    // route-specific medication icons — spray (nasal) and cream/tube (topical),
    // so a program's icon always matches how it's actually taken.
    spray: '<path d="m19 5-7 7"/><path d="M14 6.5 17.5 3"/><path d="m17 10 3.5-3.5"/><path d="M10 20a2 2 0 0 0 2-2v-3.5a2 2 0 0 0-.6-1.4l-4-4a2 2 0 0 0-1.4-.6H4a2 2 0 0 0-2 2v7.5A2 2 0 0 0 4 20Z"/>',
    cream: '<path d="M9 3h6l1 4H8Z"/><path d="M8 7h8l1 12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Z"/><path d="M9 12h6"/>',
    capsule: '<rect x="2" y="9" width="20" height="6" rx="3"/><path d="M12 9v6"/>',
    sparkles: '<path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z"/><path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14Z"/>',
    // brand mark — an olive leaf, used in every sidebar/login/document header
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    // compounded-peptide vial — distinguishes an injectable peptide (drawn
    // from a vial) from a GLP-1 pen/auto-injector at a glance
    vial: '<path d="M9 3h6"/><path d="M10 3v4.5L7.4 16.6A3 3 0 0 0 10.3 20.5h3.4a3 3 0 0 0 2.9-3.9L14 7.5V3"/><path d="M7.7 13h8.6"/>',
    // mood faces for the daily check-in feeling scale
    faceSmile: '<circle cx="12" cy="12" r="10"/><path d="M8 14.5s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01"/><path d="M15 9h.01"/>',
    faceMeh: '<circle cx="12" cy="12" r="10"/><path d="M8.5 15h7"/><path d="M9 9h.01"/><path d="M15 9h.01"/>',
    faceFrown: '<circle cx="12" cy="12" r="10"/><path d="M16 16.5s-1.5-2-4-2-4 2-4 2"/><path d="M9 9h.01"/><path d="M15 9h.01"/>',
    battery: '<rect x="2" y="7" width="17" height="10" rx="2.5"/><path d="M22 10.5v3"/>',
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.info}</svg>`;
}

// Maps a medication's administration route to the icon that best represents
// it (a doctor scanning a list should see "pill" for something they swallow,
// not "syringe" — route strings are free text like "Subcutaneous injection"
// or "Oral capsules", so this matches on keywords rather than exact values).
function routeIcon(route) {
  const r = String(route || "").toLowerCase();
  if (r.includes("inject") || r.includes("subcut") || r.includes("needle")) return "syringe";
  if (r.includes("nasal") || r.includes("spray")) return "spray";
  if (r.includes("topical") || r.includes("cream") || r.includes("serum") || r.includes("foam") || r.includes("skin")) return "cream";
  if (r.includes("capsule")) return "capsule";
  return "pill"; // oral / tablet / unknown — pill is the safest generic default
}

// ── medication illustrations ──────────────────────────────────────
// Small original flat-illustration graphics per administration route —
// used where a plain single-color icon feels too thin (patient portal
// medication rows, phase card). Not a photo of any real product; drawn
// locally so nothing is fetched or downloaded from a third party.
// Real product photos (manufacturer/pharmacy photos of the exact branded
// product) for the medications that have one. Peptides are compounded in
// generic unlabelled vials with no official brand photo, so they use the
// shared PEPTIDE_VIAL_PHOTO below instead.
const MED_PHOTOS = {
  "Wegovy": "/med-images/wegovy-pen.png",
  "Wegovy Pill": "/med-images/wegovy-pill.png",
  "Mounjaro": "/med-images/mounjaro-pen.png",
};
const PEPTIDE_VIAL_PHOTO = "/med-images/peptide-vial.png";

// Real photo when we have one for this exact medication, else null.
// `category` (a plan's "peptide"/"glp1"/"custom" field) decides the vial
// fallback — passing it is optional but recommended wherever a plan/category
// is available, since it doesn't depend on any preset list being loaded.
function medPhoto(medication, category) {
  if (MED_PHOTOS[medication]) return MED_PHOTOS[medication];
  if (category === "peptide") return PEPTIDE_VIAL_PHOTO;
  if (typeof S !== "undefined" && S && S.presets && S.presets.peptideInfo && S.presets.peptideInfo[medication]) {
    return PEPTIDE_VIAL_PHOTO;
  }
  return null;
}

function productIllustration(route, size = 48) {
  const r = routeIcon(route);
  const bodies = {
    syringe: `
      <rect x="19" y="4" width="10" height="14" rx="3" fill="#1E6557"/>
      <rect x="22" y="1" width="4" height="5" rx="1.5" fill="#00382F"/>
      <rect x="16" y="17" width="16" height="26" rx="6" fill="#F5EBDD" stroke="#00382F" stroke-width="2"/>
      <rect x="20" y="22" width="8" height="16" rx="2" fill="#C6A15B"/>
      <path d="M24 43v6" stroke="#00382F" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M20 49h8" stroke="#00382F" stroke-width="2.5" stroke-linecap="round"/>`,
    pill: `
      <ellipse cx="24" cy="24" rx="21" ry="21" fill="#DCEBE2"/>
      <rect x="10" y="18" width="28" height="12" rx="6" fill="#1E6557" transform="rotate(-25 24 24)"/>
      <rect x="10" y="18" width="14" height="12" rx="6" fill="#FFFCF8" transform="rotate(-25 24 24)"/>`,
    capsule: `
      <ellipse cx="24" cy="24" rx="21" ry="21" fill="#F5EBDD"/>
      <rect x="9" y="19" width="30" height="10" rx="5" fill="#C6A15B" transform="rotate(-8 24 24)"/>
      <rect x="9" y="19" width="15" height="10" rx="5" fill="#00382F" transform="rotate(-8 24 24)"/>`,
    spray: `
      <ellipse cx="24" cy="24" rx="21" ry="21" fill="#DCEBE2"/>
      <rect x="19" y="20" width="10" height="20" rx="2.5" fill="#1E6557"/>
      <rect x="17" y="14" width="14" height="7" rx="2" fill="#00382F"/>
      <rect x="21" y="8" width="6" height="7" rx="1.5" fill="#C6A15B"/>
      <path d="M31 12 37 8M32 16 39 15M31 20 38 20" stroke="#C6A15B" stroke-width="2" stroke-linecap="round"/>`,
    cream: `
      <ellipse cx="24" cy="24" rx="21" ry="21" fill="#F5EBDD"/>
      <rect x="15" y="18" width="18" height="22" rx="4" fill="#FFFCF8" stroke="#00382F" stroke-width="2"/>
      <rect x="15" y="18" width="18" height="7" rx="3" fill="#00382F"/>
      <rect x="19" y="8" width="10" height="11" rx="2" fill="#00382F"/>`,
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" aria-hidden="true">${bodies[r] || bodies.pill}</svg>`;
}

// ── medication form icons ─────────────────────────────────────────
// Filled two-tone glyphs drawn to the actual shape of what the patient
// holds — an auto-injector pen, a compounded vial, a nasal bottle, a
// capsule, a tablet, a tube. The old outline glyphs made every medication
// look alike; here the silhouette does the distinguishing and the
// medication's own colour does the rest (both tones are currentColor, so a
// single `color` on the parent tints the whole icon).
const MED_FORM_ART = {
  pen: `<rect class="mf-b" x="6.6" y="1.6" width="10.8" height="19.2" rx="4.4"/>
        <path class="mf-s" d="M9 2.1a4.4 4.4 0 0 1 6 0V7H9z"/>
        <rect class="mf-s" x="9.4" y="9.5" width="5.2" height="6.2" rx="1.4"/>
        <path class="mf-s" d="M10.5 20.8h3l-1.5 2.9z"/>`,
  vial: `<path class="mf-b" d="M8 8.6c0-.9.4-1.4 1-1.9V5h6v1.7c.6.5 1 1 1 1.9V19a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3z"/>
         <path class="mf-s" d="M8 13.5h8V19a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3z"/>
         <rect class="mf-s" x="8.6" y="1.6" width="6.8" height="3.6" rx="1.2"/>`,
  nasal: `<path class="mf-b" d="M9 10.5h6a2 2 0 0 1 2 2V20a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-7.5a2 2 0 0 1 2-2z"/>
          <path class="mf-s" d="M10 6.4h4v4.1h-4z"/>
          <path class="mf-s" d="M10.3 2.2h3.4a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-3.4a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1z"/>
          <circle class="mf-s" cx="18.6" cy="3.4" r="1"/><circle class="mf-s" cx="20.8" cy="6" r=".85"/><circle class="mf-s" cx="18.2" cy="7.6" r=".7"/>`,
  capsule: `<path class="mf-b" d="M15.8 3.3a5 5 0 0 1 7.1 7.1l-9.5 9.5a5 5 0 1 1-7.1-7.1z"/>
            <path class="mf-s" d="M6.3 12.8 11 8.1l4.95 4.95-4.7 4.7a3.5 3.5 0 0 1-4.95-4.95z"/>`,
  tablet: `<circle class="mf-b" cx="12" cy="12" r="9.2"/>
           <path class="mf-s" d="M12 3.4a8.6 8.6 0 0 1 0 17.2z"/>
           <rect class="mf-s" x="11.3" y="5.4" width="1.4" height="13.2" rx=".7"/>`,
  cream: `<path class="mf-b" d="M8 8h8l1 11.6a2.4 2.4 0 0 1-2.4 2.6H9.4A2.4 2.4 0 0 1 7 19.6z"/>
          <path class="mf-s" d="M9.4 2.6h5.2l.9 4.2H8.5z"/>
          <rect class="mf-s" x="9.6" y="12" width="4.8" height="1.5" rx=".75"/>`,
};

// Which drawing represents this plan: peptides come in vials, GLP-1s in
// pens, everything else follows how it is taken.
function medForm(plan) {
  const r = routeIcon(plan.route);
  if (r === "syringe") return plan.category === "peptide" ? "vial" : "pen";
  if (r === "spray") return "nasal";
  if (r === "cream") return "cream";
  if (r === "capsule") return "capsule";
  return "tablet";
}

function medFormIcon(plan, size = 24) {
  const art = MED_FORM_ART[medForm(plan)] || MED_FORM_ART.tablet;
  return `<svg class="med-form" width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${art}</svg>`;
}

// ── medication colour identity ────────────────────────────────────
// Each of a patient's medications gets its own colour so they can tell
// them apart at a glance — on the home list, the Log picker and the Guide.
// The palette is deep, clinical and white-text-safe, with no orange/brown/
// yellow so it never competes with the brand gold. Assignment is stable per
// plan id and deterministic; the GLP-1 (the usual anchor medication) always
// takes the signature emerald.
const MED_PALETTE = ["#1E6557", "#2C6E8F", "#6C4FB0", "#1F7A68", "#5B7248", "#8E4A6E"];
function medCatRank(p) {
  return p.category === "glp1" ? 0 : p.category === "peptide" ? 1 : 2;
}
function medColorMap(plans) {
  // Medications the patient is actually on claim the most distinct colours
  // first; finished programs take what is left. Otherwise a long history
  // pushes the live medications into near-identical shades.
  const order = [...(plans || [])].sort((a, b) =>
    (a.status === "active" ? 0 : 1) - (b.status === "active" ? 0 : 1) ||
    medCatRank(a) - medCatRank(b) || (a.id - b.id));
  const map = {};
  order.forEach((p, i) => { map[p.id] = MED_PALETTE[i % MED_PALETTE.length]; });
  return map;
}
// Colour for one plan — reads the map computed at boot, else falls back to
// computing from the loaded plans, else the signature emerald.
function medColor(plan) {
  if (!plan) return MED_PALETTE[0];
  if (typeof S !== "undefined" && S && S.medColors && S.medColors[plan.id]) return S.medColors[plan.id];
  if (typeof S !== "undefined" && S && S.me && S.me.plans) return medColorMap(S.me.plans)[plan.id] || MED_PALETTE[0];
  return MED_PALETTE[0];
}
// Short "how it's taken" label for a medication card badge.
function routeLabelShort(route) {
  const r = routeIcon(route);
  return r === "syringe" ? "Injection" : r === "spray" ? "Nasal spray" : r === "cream" ? "Topical" : "Oral";
}
// Icon that best represents the medication itself: injectable peptides come
// in vials, GLP-1s in pens, everything else follows its route.
function medIcon(plan) {
  const r = routeIcon(plan.route);
  if (r === "syringe" && plan.category === "peptide") return "vial";
  return r;
}

// ── injection-site body map ───────────────────────────────────────
// A clean front-facing figure (built from simple primitives, no rotation)
// with one injection zone highlighted in the medication's colour. Same
// silhouette in every tile, different zone lit — so the abdomen / thigh /
// arm sites read anatomically at a glance instead of as plain text chips.
// ── clickable injection-site body map ─────────────────────────────
// One anatomical diagram the patient taps directly: front torso with the
// four abdominal quadrants around the navel (numbered, the way rotation is
// taught), both upper thighs, and both upper arms. Replaces the old grid of
// eight separate figures — you now point at the spot on a body instead of
// reading labels off tiles.
//
// The drawing itself is inert; each zone is a real <button> overlaid on it
// in percentage coordinates, so zones scale with the diagram while keeping
// focus rings, aria-pressed and keyboard activation. `l`/`t` are the zone
// centre and `w`/`h` its size, as a percentage of the 320×210 diagram box.
// Three medical illustrations laid out as one figure — left arm, torso
// (four abdominal quadrants + both thighs), right arm. `flex` is each
// panel's share of the row, set from the artwork's own aspect ratio so the
// three line up at a common height.
//
// Zone coordinates are percentages *of their own panel*, measured from the
// artwork: `l`/`t` is the centre, `w`/`h` the size. Sites are named in full
// ("Upper left abdomen", not "Abdomen Upper L") because the name is shown
// back to the patient and stored on the dose record.
// Sides are anatomical — the figure faces the reader, so the panel drawn on
// the reader's left is the patient's RIGHT arm, and quadrant 1 (reader's
// left) is their upper-right abdomen. This matches how the illustrations
// are named and how clinical charts label sides.
const BODY_PANELS = [
  {
    img: "/body/arm-right.png", alt: "Right arm", flex: 21,
    zones: [{ name: "Right arm", round: true, l: 42, t: 20.1, w: 38, h: 14.2 }],
  },
  {
    img: "/body/torso.png", alt: "Abdomen and thighs", flex: 54,
    zones: [
      { name: "Upper right abdomen", l: 30.1, t: 18.0, w: 29.7, h: 18.8 },
      { name: "Upper left abdomen",  l: 64.1, t: 18.1, w: 29.1, h: 18.3 },
      { name: "Lower right abdomen", l: 27.2, t: 38.1, w: 33.1, h: 16.8 },
      { name: "Lower left abdomen",  l: 67.5, t: 37.7, w: 33.1, h: 16.8 },
      { name: "Right thigh", round: true, l: 23.6, t: 82.3, w: 19.3, h: 12.3 },
      { name: "Left thigh",  round: true, l: 77.0, t: 82.5, w: 19.3, h: 12.3 },
    ],
  },
  {
    img: "/body/arm-left.png", alt: "Left arm", flex: 20,
    zones: [{ name: "Left arm", round: true, l: 54.8, t: 20.1, w: 41, h: 14.2 }],
  },
];

// Flat list of every site, in the order a patient reads them.
const INJECTION_SITES = BODY_PANELS.flatMap((p) => p.zones);

// `mc` is the medication's colour — the chosen zone fills with it.
function injectionBodyMap(mc) {
  return `
  <div class="bodymap" style="--mc:${mc}">
    ${BODY_PANELS.map((p) => `
      <div class="bm-fig" style="flex:0 0 ${p.flex}%">
        <img src="${p.img}" alt="${esc(p.alt)}" draggable="false">
        ${p.zones.map((z) => `
          <button type="button" class="hs${z.round ? " round" : ""}" data-site="${esc(z.name)}"
            style="--l:${z.l}%;--t:${z.t}%;--w:${z.w}%;--h:${z.h}%"
            aria-label="${esc(z.name)}" aria-pressed="false"></button>`).join("")}
      </div>`).join("")}
  </div>`;
}

// ── severity glyph ────────────────────────────────────────────────
// A tiny 4-step level meter shown on every symptom option: the bars fill
// up as the answer gets more severe, so intensity reads at a glance even
// before the colour registers (and stays legible for colour-blind users,
// who otherwise only have the text). Neutral by design — it shows "how
// much", which suits every scale from Nausea to Hunger.
function severityBars(level, total) {
  const n = Math.max(2, total);
  const on = Math.max(1, Math.min(n, level));
  const W = 3, GAP = 1.6, H = 10;
  let bars = "";
  for (let i = 0; i < n; i++) {
    const h = 3.4 + (i / (n - 1)) * (H - 3.4);
    bars += `<rect x="${(i * (W + GAP)).toFixed(2)}" y="${(H - h).toFixed(2)}" width="${W}" height="${h.toFixed(2)}" rx="1.1" class="${i < on ? "sb-on" : "sb-off"}"/>`;
  }
  const w = n * W + (n - 1) * GAP;
  return `<svg class="sev-bars" viewBox="0 0 ${w.toFixed(2)} ${H}" width="${w.toFixed(2)}" height="${H}" aria-hidden="true">${bars}</svg>`;
}

// ── modal ────────────────────────────────────────────────────────
function modal(html, wide) {
  const scrim = document.createElement("div");
  scrim.className = "modal-scrim";
  scrim.innerHTML = `<div class="modal${wide ? " modal-wide" : ""}" role="dialog" aria-modal="true">${html}</div>`;
  scrim.addEventListener("click", (e) => { if (e.target === scrim) scrim.remove(); });
  document.addEventListener("keydown", function onEsc(e) { if (e.key === "Escape") { scrim.remove(); document.removeEventListener("keydown", onEsc); } });
  document.body.appendChild(scrim);
  scrim.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => scrim.remove()));
  return scrim;
}

// ── toast ────────────────────────────────────────────────────────
// `action` ({label, onClick}) adds a button, and stays up long enough to reach it.
function toast(msg, type = "ok", action) {
  let wrap = document.querySelector(".toast-wrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.className = "toast-wrap";
    wrap.setAttribute("aria-live", "polite");
    document.body.appendChild(wrap);
  }
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.innerHTML = `${icon(type === "ok" ? "checkCircle" : "alert", 18)}<span></span>`;
  el.querySelector("span").textContent = msg;
  wrap.appendChild(el);
  if (action) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "toast-action";
    btn.textContent = action.label;
    btn.addEventListener("click", () => { el.remove(); action.onClick(); });
    el.appendChild(btn);
  }
  setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity .3s"; setTimeout(() => el.remove(), 320); }, action ? 8000 : 3800);
}

// ── formatting ───────────────────────────────────────────────────
// Doses some patients begin on instead of the usual first step.
const HIGHER_START = { Wegovy: "0.5mg" };
const isHigherStart = (medication, dose) => !!dose && HIGHER_START[medication] === String(dose).replace(/\s+/g, "");

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function initials(name) {
  return String(name || "?").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
}

// ── unit conversion (metric is always what's stored — these only help entry) ──
function cmToFtIn(cm) {
  const totalIn = Number(cm) / 2.54;
  if (!isFinite(totalIn) || totalIn <= 0) return null;
  let ft = Math.floor(totalIn / 12);
  let inch = Math.round((totalIn - ft * 12) * 10) / 10;
  if (inch >= 12) { ft += 1; inch -= 12; }
  return { ft, inch };
}
function ftInToCm(ft, inch) {
  const total = (Number(ft) || 0) * 12 + (Number(inch) || 0);
  return total > 0 ? Math.round(total * 2.54 * 10) / 10 : null;
}
function kgToLbs(kg) {
  const n = Number(kg);
  return isFinite(n) && n > 0 ? Math.round(n * 2.20462 * 10) / 10 : null;
}
function lbsToKg(lbs) {
  const n = Number(lbs);
  return isFinite(n) && n > 0 ? Math.round((n / 2.20462) * 10) / 10 : null;
}

// Wires a metric input (cm or kg) to one or two imperial helper inputs so a
// doctor or patient can type in whichever unit they think in — the metric
// field stays the one value that's actually collected/stored. `toImperial`
// fills the helper field(s) from the metric value; `toMetric` computes the
// metric value from the helper field(s). Typing in either direction updates
// the other; the metric field's own existing listeners (BMI live-calc, etc.)
// still fire normally since we dispatch a real "input" event on it.
function wireUnitHelper(metricEl, helperEls, toImperial, toMetric) {
  if (!metricEl || helperEls.some((el) => !el)) return;
  const fillHelpers = () => {
    const vals = toImperial(metricEl.value);
    if (!vals) return;
    helperEls.forEach((el, i) => { el.value = vals[i] ?? ""; });
  };
  fillHelpers();
  metricEl.addEventListener("input", fillHelpers);
  const fillMetric = () => {
    const v = toMetric(...helperEls.map((el) => el.value));
    if (v == null) return;
    metricEl.value = v;
    metricEl.dispatchEvent(new Event("input", { bubbles: true }));
  };
  helperEls.forEach((el) => el.addEventListener("input", fillMetric));
}

function fmtDate(iso, withTime = false) {
  if (!iso) return "—";
  const d = new Date(iso.includes("T") || iso.includes(" ") ? iso.replace(" ", "T") + (iso.endsWith("Z") ? "" : "Z") : iso + "T12:00:00");
  if (isNaN(d)) return iso;
  const opts = { day: "numeric", month: "short", year: "numeric" };
  if (withTime) { opts.hour = "2-digit"; opts.minute = "2-digit"; }
  return d.toLocaleDateString("en-GB", opts);
}

// DD/MM/YYYY — the date format DarDoc's clinical encounter notes use.
function fmtDMY(d) {
  const dt = d ? new Date(d) : new Date();
  const dd = String(dt.getDate()).padStart(2, "0");
  const mm = String(dt.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${dt.getFullYear()}`;
}

function timeAgo(iso) {
  if (!iso) return "never";
  const d = new Date(iso.replace(" ", "T") + (iso.endsWith("Z") ? "" : "Z"));
  if (isNaN(d)) return iso;
  const s = (Date.now() - d.getTime()) / 1000;
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  if (s < 86400 * 30) return `${Math.floor(s / 86400)}d ago`;
  return fmtDate(iso);
}

// ── tiny SVG line chart (no dependencies) ────────────────────────
// points: [{x: Date|number, y: number, label}], opts: {height, color, unit}
function lineChart(points, opts = {}) {
  const H = opts.height || 180, W = 600, PAD = { t: 16, r: 14, b: 26, l: 40 };
  const color = opts.color || "#00382F";
  if (!points || points.length === 0) return "";
  const xs = points.map((p) => +new Date(p.x));
  const ys = points.map((p) => p.y);
  const xMin = Math.min(...xs), xMax = Math.max(...xs) || xMin + 1;
  let yMin = Math.min(...ys), yMax = Math.max(...ys);
  const spread = (yMax - yMin) || 1;
  yMin -= spread * 0.15; yMax += spread * 0.15;
  const px = (x) => PAD.l + ((x - xMin) / (xMax - xMin || 1)) * (W - PAD.l - PAD.r);
  const py = (y) => PAD.t + (1 - (y - yMin) / (yMax - yMin)) * (H - PAD.t - PAD.b);
  const pts = points.map((p) => `${px(+new Date(p.x)).toFixed(1)},${py(p.y).toFixed(1)}`);
  const area = `M${pts[0]} L${pts.join(" L")} L${px(xMax).toFixed(1)},${H - PAD.b} L${px(xMin).toFixed(1)},${H - PAD.b} Z`;
  // y gridlines
  let grid = "", labels = "";
  for (let i = 0; i <= 3; i++) {
    const yv = yMin + ((yMax - yMin) * i) / 3;
    const yy = py(yv);
    grid += `<line x1="${PAD.l}" y1="${yy}" x2="${W - PAD.r}" y2="${yy}" stroke="#E6D9C5" stroke-width="1"/>`;
    labels += `<text x="${PAD.l - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="#4F6962">${yv.toFixed(yMax - yMin < 8 ? 1 : 0)}</text>`;
  }
  // x labels: first, middle, last
  const xIdx = points.length > 2 ? [0, Math.floor(points.length / 2), points.length - 1] : points.map((_, i) => i);
  let xLabels = "";
  for (const i of [...new Set(xIdx)]) {
    xLabels += `<text x="${px(xs[i])}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#4F6962">${new Date(xs[i]).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</text>`;
  }
  const dots = points.length <= 40
    ? points.map((p, i) => `<circle cx="${px(xs[i])}" cy="${py(p.y)}" r="3.5" fill="#FFFCF8" stroke="${color}" stroke-width="2"><title>${esc(fmtDate(String(p.x)))} — ${p.y}${esc(opts.unit || "")}</title></circle>`).join("")
    : "";
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto" role="img" aria-label="${esc(opts.aria || "Trend chart")}">
    ${grid}${labels}${xLabels}
    <path d="${area}" fill="${color}" opacity="0.08"/>
    <polyline points="${pts.join(" ")}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
    ${dots}
  </svg>`;
}

// ── animated stacked bar chart: buckets = [{label, [seriesKey]: n, ...}] ──
// series = [{key, color, label}]. Bars grow from 0 on mount via CSS
// (`.bar-rise`, defined in theme.css) staggered by nth-of-type delay.
function stackedBarChart(buckets, series, opts = {}) {
  const H = opts.height || 190, W = 700, PAD = { t: 10, r: 10, b: 24, l: 8 };
  const innerH = H - PAD.t - PAD.b;
  const maxTotal = Math.max(1, ...buckets.map((b) => series.reduce((s, sr) => s + (b[sr.key] || 0), 0)));
  const bw = (W - PAD.l - PAD.r) / buckets.length;
  const barW = Math.min(22, bw * 0.6);
  let bars = "", xLabels = "";
  const xIdx = buckets.length > 2 ? [0, Math.floor(buckets.length / 2), buckets.length - 1] : buckets.map((_, i) => i);
  buckets.forEach((b, i) => {
    const cx = PAD.l + bw * i + bw / 2;
    let yCursor = H - PAD.b;
    series.forEach((sr) => {
      const v = b[sr.key] || 0;
      if (!v) return;
      const h = (v / maxTotal) * innerH;
      yCursor -= h;
      bars += `<rect class="bar-rise" style="animation-delay:${(i * 22)}ms" x="${(cx - barW / 2).toFixed(1)}" y="${yCursor.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="2.5" fill="${sr.color}"><title>${esc(b.label)} — ${esc(sr.label)}: ${v}</title></rect>`;
    });
    if (xIdx.includes(i)) xLabels += `<text x="${cx.toFixed(1)}" y="${H - 6}" text-anchor="middle" font-size="11" fill="#4F6962">${esc(b.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto" role="img" aria-label="${esc(opts.aria || "Trend chart")}">
    <line x1="${PAD.l}" y1="${H - PAD.b}" x2="${W - PAD.r}" y2="${H - PAD.b}" stroke="#E6D9C5" stroke-width="1"/>
    ${bars}${xLabels}
  </svg>`;
}

// ── animated donut chart: distribution = [{name, value, color}] ──────────
// Ring segments draw in via CSS stroke-dashoffset transition (`.donut-seg`).
function donutChart(distribution, opts = {}) {
  const size = opts.size || 180, stroke = opts.stroke || 22;
  const r = (size - stroke) / 2, cx = size / 2, cy = size / 2, circ = 2 * Math.PI * r;
  const total = distribution.reduce((s, d) => s + d.value, 0) || 1;
  let offset = 0, segs = "";
  distribution.forEach((d, i) => {
    if (!d.value) return;
    const frac = d.value / total;
    const len = frac * circ;
    segs += `<circle class="donut-seg" style="animation-delay:${i * 120}ms" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${d.color}" stroke-width="${stroke}"
      stroke-dasharray="${len.toFixed(2)} ${(circ - len).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})">
      <title>${esc(d.name)}: ${d.value} (${Math.round(frac * 100)}%)</title>
    </circle>`;
    offset += len;
  });
  return `<svg viewBox="0 0 ${size} ${size}" style="width:100%;max-width:${size}px;height:auto;display:block;margin:0 auto" role="img" aria-label="${esc(opts.aria || "Distribution chart")}">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#EEE1CF" stroke-width="${stroke}"/>
    ${segs}
    <text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="22" font-weight="800" fill="#0C2620">${total}</text>
    <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="10.5" fill="#4F6962">total</text>
  </svg>`;
}

// ── animated count-up for KPI numbers: call after the element is in the DOM ─
function animateCountUp(el, target, duration = 900, suffix = "") {
  if (!el) return;
  const start = 0;
  const t0 = performance.now();
  const step = (t) => {
    const p = Math.min(1, (t - t0) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(start + (target - start) * eased).toLocaleString() + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// ── domain helpers ───────────────────────────────────────────────
function calcBMIClient(hCm, wKg) {
  if (!hCm || !wKg) return null;
  const m = hCm / 100;
  return Math.round((wKg / (m * m)) * 10) / 10;
}
function bmiCategoryClient(bmi) {
  if (bmi == null) return "";
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal weight";
  if (bmi < 30) return "Overweight";
  if (bmi < 35) return "Obesity Class I";
  if (bmi < 40) return "Obesity Class II";
  return "Obesity Class III";
}

function frequencyToHours(freq) {
  const f = String(freq || "").toLowerCase();
  if (f.includes("week") && !f.includes("twice") && !f.includes("3")) return 168;
  if (f.includes("twice a week") || f.includes("2x")) return 84;
  if (f.includes("3 times") || f.includes("3x")) return 56;
  if (f.includes("every 3 days")) return 72;
  if (f.includes("every other")) return 48;
  if (f.includes("daily") || f.includes("5 days")) return 24;
  return 168;
}

// Opens the doctor's own email app with everything filled in, ready to send —
// the same idea as a WhatsApp link. WhatsApp's *bold* markers are removed
// because email shows them as literal asterisks.
function emailHref(to, subject, body) {
  const text = String(body || "").replace(/\*([^*\n]+)\*/g, "$1").replace(/\r?\n/g, "\r\n");
  return `mailto:${encodeURI(String(to || "").trim())}?subject=${encodeURIComponent(subject || "")}&body=${encodeURIComponent(text)}`;
}
function openEmail(to, subject, body) {
  const a = document.createElement("a");
  a.href = emailHref(to, subject, body);
  a.click();
  if (!String(to || "").trim()) toast("No email on file — add the address in your email app");
}

// A call link that works on phones and on computers with a calling app. Local
// numbers (05…) dial as they are; anything else is an international number.
function telHref(mobile) {
  const m = String(mobile || "").replace(/[^\d]/g, "");
  return m.startsWith("0") ? `tel:${m}` : `tel:+${m}`;
}

function waLink(mobile, text) {
  const m = String(mobile || "").replace(/[^\d]/g, "");
  return `https://wa.me/${m}?text=${encodeURIComponent(text)}`;
}

// Mirrors the server's normMobile() in src/api.js, so a mobile number typed
// into the intake form can be matched against already-stored patient records.
function normMobileClient(m) {
  return String(m || "").replace(/[^\d+]/g, "").replace(/^\+/, "").replace(/^00/, "");
}

// ── clinical metrics (matches Consult-Buddy's WeightLossIntake maths) ─────
// p: { heightCm, weightKg, age, gender, activityLevel }
function computeMetrics(p, activityLevels) {
  const h = +p.heightCm, w = +p.weightKg, a = +p.age;
  const bmi = calcBMIClient(h, w);
  const bmiCat = bmiCategoryClient(bmi);
  let bmr = null;
  if (w && h && a) {
    const base = 10 * w + 6.25 * h - 5 * a;
    bmr = Math.round(p.gender === "Female" ? base - 161 : base + 5);
  }
  const mult = (activityLevels && activityLevels[p.activityLevel]) ? activityLevels[p.activityLevel].multiplier : 1.2;
  const tdee = bmr ? Math.round(bmr * mult) : null;
  const target = tdee ? Math.max(1200, tdee - 500) : null;   // 500 kcal deficit, floored at 1200
  // Protein: 1.2–1.5 g per kg of the patient's goal weight when they have a
  // weight-loss goal (one below their current weight), else of their weight.
  const goal = +p.goalWeightKg;
  const useGoal = goal > 0 && (!w || goal < w);
  const proteinBasisKg = useGoal ? goal : (w || null);
  const proteinBasis = proteinBasisKg ? (useGoal ? "goal" : "current") : null;
  const proteinMin = proteinBasisKg ? Math.round(proteinBasisKg * 1.2) : null;
  const proteinMax = proteinBasisKg ? Math.round(proteinBasisKg * 1.5) : null;
  return { bmi, bmiCat, bmr, tdee, target, proteinMin, proteinMax, proteinBasisKg, proteinBasis };
}

// Full structured EMR builder lives in public/doctor/app.js
// (buildMultiClinicalSuggestion) — it needs S.templates/S.presets/S.user,
// which aren't available to the patient-facing pages that load shared.js.
