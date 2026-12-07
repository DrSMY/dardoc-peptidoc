// The messages DocCare writes for staff to send (WhatsApp, email): their
// default wording, and how a draft is filled in. A clinic's Super admin can
// rewrite any of them in Settings → Message drafts; the edited version is
// stored per clinic and used everywhere instead of the default here.
//
// Drafts use fill-ins in double braces, {{name}}. A part in double square
// brackets, [[ — {{clinic}}]], is left out when a fill-in inside it is
// empty. A line holding only an empty fill-in is left out too.
"use strict";

// What each fill-in means, shown in the editor.
const MESSAGE_FIELDS = {
  name: "Title and first name, e.g. Mr Test",
  first_name: "First name only",
  full_name: "Title and full name",
  doctor_name: "The doctor sending it",
  signature: "The sender's signature (from Settings → Your signature)",
  clinic: "Clinic name",
  medications: "The medication(s), e.g. Wegovy 0.25mg",
  guide_link: "The patient's guide link",
  refill_link: "The patient's refill link",
  form_link: "The patient's information form link",
  portal_link: "The patient portal address",
  mobile: "The patient's mobile number",
  pin: "The new portal PIN",
  patient_no: "Patient number",
  patient_email: "The patient's email (blank when none)",
  document: "\"treatment guide\" or \"health plan\"",
  safety_examples: "\"pregnancy or certain medical conditions\" (men: \"certain medical conditions\")",
};

const WELCOME_LINES = "Welcome to your treatment journey.\nOur goal is sustainable results while protecting your health, preserving muscle, improving nutrition, and building habits that can continue long term.\nWe're here to support you throughout your treatment — with messages, follow-ups, refills, and personalised guidance whenever you need them.";

// group, label, when it's used, whether it has a subject, fill-ins offered.
const MESSAGE_TEMPLATES = [
  { key: "guide_link", group: "Guides", label: "Guide link: treatment", use: "Send guide link, for a patient on medication.", fields: ["name", "full_name", "first_name", "clinic", "guide_link", "signature", "doctor_name"],
    subject: "Your personal treatment guide[[ — {{clinic}}]]",
    body: `🩺 *PERSONAL TREATMENT GUIDE*\n\n👋 *WELCOME TO YOUR TREATMENT JOURNEY*\nDear {{name}},\n\n${WELCOME_LINES}\n\nTap the link to open it — you can expand each section to see how to take your medication, what to expect, side effects and when to contact us:\n\n{{guide_link}}\n\n\n{{signature}}` },
  { key: "plan_link", group: "Guides", label: "Guide link: health plan", use: "Send guide link, for a visit with nothing prescribed.", fields: ["name", "full_name", "first_name", "clinic", "guide_link", "signature", "doctor_name"],
    subject: "Your personal health plan[[ — {{clinic}}]]",
    body: "🩺 *PERSONAL HEALTH PLAN*\n\nDear {{name}},\n\nThank you for your visit. Your personal plan is ready, built around your goals.\nIt includes your daily protein and nutrition targets, how to build your plate, an example day of eating, and how medication could help if you need it later.\n\nTap the link to open it:\n\n{{guide_link}}\n\n\n{{signature}}" },
  { key: "guide_pdf", group: "Guides", label: "PDF message: treatment", use: "Send PDF by WhatsApp or your own email, for a patient on medication.", fields: ["name", "full_name", "first_name", "clinic", "signature", "doctor_name"],
    subject: "Your personal treatment guide[[ — {{clinic}}]]",
    body: `🩺 *PERSONAL TREATMENT GUIDE*\n\n👋 *WELCOME TO YOUR TREATMENT JOURNEY*\nDear {{name}},\n\n${WELCOME_LINES}\n\nYour personal treatment guide is attached as a PDF. It covers how to take your medication, what to expect, food and daily habits, side effects and when to contact us, and your follow-up.\n\n\n{{signature}}` },
  { key: "plan_pdf", group: "Guides", label: "PDF message: health plan", use: "Send PDF by WhatsApp or your own email, for a visit with nothing prescribed.", fields: ["name", "full_name", "first_name", "clinic", "signature", "doctor_name"],
    subject: "Your personal health plan[[ — {{clinic}}]]",
    body: "🩺 *PERSONAL HEALTH PLAN*\n\nDear {{name}},\n\nThank you for your visit. Your personal plan is ready, built around your goals.\nIt's attached as a PDF. It includes your daily protein and nutrition targets, how to build your plate, an example day of eating, and how medication could help if you need it later.\n\n\n{{signature}}" },

  { key: "email_patient_guide", group: "Guide emails", label: "Email to patient: treatment", use: "Email with PDF, sent from the clinic's email to the patient.", fields: ["name", "full_name", "first_name", "clinic", "doctor_name", "signature"],
    subject: "Your treatment guide from {{doctor_name}}, {{clinic}}",
    body: "Dear {{name}},\n\nPlease find attached your personal treatment guide. It explains how to take your treatment, your dosage, what to expect, food and daily habits, and when to contact us.\n\nIf you have any questions, simply reply to this email.\n\nKind regards,\n{{signature}}" },
  { key: "email_patient_plan", group: "Guide emails", label: "Email to patient: health plan", use: "Email with PDF to the patient, for a visit with nothing prescribed.", fields: ["name", "full_name", "first_name", "clinic", "doctor_name", "signature"],
    subject: "Your health plan from {{doctor_name}}, {{clinic}}",
    body: "Dear {{name}},\n\nThank you for your visit. Your personal health plan is attached. It sets out your daily nutrition targets, how to build your plate, and an example day of eating.\n\nIf you have any questions, simply reply to this email.\n\nKind regards,\n{{signature}}" },
  { key: "email_clinic", group: "Guide emails", label: "Email to the clinic care team", use: "Email with PDF to the clinic's care address, to pass on.", fields: ["full_name", "patient_no", "mobile", "patient_email", "document", "clinic", "doctor_name", "signature"],
    subject: "Patient {{document}} for {{full_name}}, patient no. {{patient_no}}",
    body: "Hello team,\n\nPlease find attached the personal {{document}} for {{full_name}}, patient no. {{patient_no}}[[, mobile {{mobile}}]].\n[[The patient's email is {{patient_email}}. ]]Please pass it on to the patient through the usual channel.\n\nThank you,\n{{signature}}" },

  { key: "refill_link", group: "Refills & follow-ups", label: "Refill link", use: "Send refill link, and the refill reminder from the dashboard.", fields: ["name", "full_name", "first_name", "clinic", "refill_link", "signature", "doctor_name"],
    subject: "Time for your refill[[ — {{clinic}}]]",
    body: "Hi {{name}},\n\nLooks like you're due for your next refill. Tap the link below to let me know how you're doing and your dose preference — I'll review it and confirm:\n\n{{refill_link}}\n\n\n{{signature}}" },
  { key: "refill_reminder", group: "Refills & follow-ups", label: "Refill reminder (no link)", use: "Dashboard refill reminder, when no refill link can be made.", fields: ["name", "full_name", "first_name", "clinic", "signature", "doctor_name"],
    subject: "Time for your refill[[ — {{clinic}}]]",
    body: "Hi {{name}},\n\nLooks like you're due for your next refill. Please reply to this message and we'll arrange it for you.\n\n{{signature}}" },
  { key: "followup_reminder", group: "Refills & follow-ups", label: "Follow-up reminder", use: "Dashboard reminder for a patient due a follow-up.", fields: ["name", "full_name", "first_name", "clinic", "signature", "doctor_name"],
    subject: "Time for your follow-up[[ — {{clinic}}]]",
    body: "Hi {{name}},\n\nIt's time for your follow-up. Please reply to this message and we'll arrange it for you.\n\n{{signature}}" },
  { key: "missed_appointment", group: "Refills & follow-ups", label: "Missed appointment", use: "Consultation: the patient didn't attend.", fields: ["full_name", "name", "first_name", "doctor_name", "clinic"],
    body: "Hello {{full_name}}, we noticed you weren't able to make it to your appointment with {{doctor_name}} today. No worries — let's find a time that works better for you.\n\nJust reply here or message us to reschedule, and we'll get you booked in.\n\n— {{doctor_name}}" },

  { key: "form_purchased", group: "Patient forms", label: "Information form: bought without consultation", use: "Patient information form, for someone who bought their medication first.", fields: ["name", "full_name", "first_name", "medications", "safety_examples", "form_link", "clinic", "signature", "doctor_name"],
    subject: "Please complete your details — {{clinic}}",
    body: "🩺 *COMPLETE YOUR DETAILS*\n\nDear {{name}},\n\nYou recently purchased *{{medications}}*. Since you haven't had a consultation yet, we need some information from you to complete your file and make sure your delivery and medication follow-up are done properly.\n\nIt takes about 3 minutes, and each question explains why we ask it. Some answers, such as {{safety_examples}}, affect whether a medication is safe for you, so please complete this before starting any medication.\n\nTap the link to confirm what we already have and add the rest:\n\n{{form_link}}\n\nYour doctor will review your answers and contact you if anything needs discussing.\n\n\n{{signature}}" },
  { key: "form_missed", group: "Patient forms", label: "Information form: missed consultation", use: "Patient information form, for someone who couldn't join their consultation.", fields: ["name", "full_name", "first_name", "medications", "safety_examples", "form_link", "clinic", "signature", "doctor_name"],
    subject: "Please complete your details — {{clinic}}",
    body: "🩺 *COMPLETE YOUR DETAILS*\n\nDear {{name}},\n\nWe're sorry you weren't able to join your consultation.[[ You chose *{{medications}}*.]] So that your doctor can still review your health and look after you properly, we need some information from you.\n\nIt takes about 3 minutes, and each question explains why we ask it. Some answers, such as {{safety_examples}}, affect whether a medication is safe for you, so please complete this before starting any medication.\n\nTap the link to confirm what we already have and add the rest:\n\n{{form_link}}\n\nYour doctor will review your answers and contact you if anything needs discussing.\n\n\n{{signature}}" },

  { key: "portal_access", group: "Portal access", label: "New portal PIN", use: "Patient file → new PIN.", fields: ["full_name", "name", "first_name", "portal_link", "mobile", "pin", "doctor_name", "clinic"],
    subject: "Your patient portal access[[ — {{clinic}}]]",
    body: "Hello {{full_name}}, here is your access to your personal treatment portal:\n\n🔗 {{portal_link}}\n📱 Mobile: {{mobile}}\n🔑 PIN: {{pin}}\n\nYou can view your guide, log your doses and report how you feel — I'll be following your progress.\n\n— {{doctor_name}}, {{clinic}}" },
  { key: "published_guide_new", group: "Portal access", label: "Guide published: new patient", use: "After publishing a consultation with medication, with a new PIN.", fields: ["full_name", "name", "first_name", "medications", "portal_link", "mobile", "pin", "doctor_name", "clinic"],
    subject: "Your personal treatment guide[[ — {{clinic}}]]",
    body: "Hello {{full_name}}, your personal treatment guide for {{medications}} is ready! 🎉\n\n🔗 Your portal: {{portal_link}}\n📱 Mobile: {{mobile}}\n🔑 PIN: {{pin}}\n\nView your guide, log your doses, and check in regularly — I'll be following your progress.\n\n— {{doctor_name}}, {{clinic}}" },
  { key: "published_guide_update", group: "Portal access", label: "Guide published: returning patient", use: "After publishing a consultation with medication, for a patient who already has a PIN.", fields: ["full_name", "name", "first_name", "medications", "portal_link", "doctor_name", "clinic"],
    subject: "Your personal treatment guide[[ — {{clinic}}]]",
    body: "Hello {{full_name}}, your updated treatment guide for {{medications}} is ready in your portal:\n\n🔗 {{portal_link}}\n\nSign in with your mobile number and your existing PIN (ask me for a new one if needed).\n\n— {{doctor_name}}, {{clinic}}" },
  { key: "published_plan_new", group: "Portal access", label: "Health plan published: new patient", use: "After publishing a visit with nothing prescribed, with a new PIN.", fields: ["full_name", "name", "first_name", "portal_link", "mobile", "pin", "doctor_name", "clinic"],
    subject: "Your personal health plan[[ — {{clinic}}]]",
    body: "Hello {{full_name}}, thank you for your visit today. Your personal health plan is ready in your portal:\n\n🔗 Your portal: {{portal_link}}\n📱 Mobile: {{mobile}}\n🔑 PIN: {{pin}}\n\nWe'll be in touch ahead of your next follow-up.\n\n— {{doctor_name}}, {{clinic}}" },
  { key: "published_plan_update", group: "Portal access", label: "Health plan published: returning patient", use: "After publishing a visit with nothing prescribed, for a patient who already has a PIN.", fields: ["full_name", "name", "first_name", "portal_link", "doctor_name", "clinic"],
    subject: "Your personal health plan[[ — {{clinic}}]]",
    body: "Hello {{full_name}}, thank you for your visit today. Your personal health plan is ready in your portal:\n\n🔗 {{portal_link}}\n\nSign in with your mobile number and your existing PIN (ask me for a new one if needed).\n\n— {{doctor_name}}, {{clinic}}" },
];
const MESSAGE_TEMPLATE_KEYS = MESSAGE_TEMPLATES.map((t) => t.key);

// Fills in a draft. Unknown fill-ins are left as written, so a typo shows.
function fillMessage(text, vars) {
  const val = (k) => (vars && vars[k] != null ? String(vars[k]) : null);
  let out = String(text || "").replace(/\[\[([\s\S]*?)\]\]/g, (_, inner) => {
    const names = [...inner.matchAll(/\{\{\s*(\w+)\s*\}\}/g)].map((m) => m[1]);
    return names.some((n) => !(val(n) || "").trim()) ? "" : inner;
  });
  out = out.split("\n").filter((line) => {
    const m = line.trim().match(/^\{\{\s*(\w+)\s*\}\}$/);
    return !(m && val(m[1]) != null && !val(m[1]).trim());
  }).join("\n");
  return out.replace(/\{\{\s*(\w+)\s*\}\}/g, (all, k) => (val(k) == null ? all : val(k)));
}

// Fill-ins written in a draft that the app doesn't know.
function unknownFields(text) {
  return [...new Set([...String(text || "").matchAll(/\{\{\s*(\w+)\s*\}\}/g)].map((m) => m[1]).filter((k) => !(k in MESSAGE_FIELDS)))];
}

if (typeof module !== "undefined") module.exports = { MESSAGE_TEMPLATES, MESSAGE_TEMPLATE_KEYS, MESSAGE_FIELDS, fillMessage, unknownFields };
