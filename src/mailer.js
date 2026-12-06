// Sending patient guides through the clinic's own Gmail account (SMTP over
// TLS with a Gmail app password). No company IT involvement: the clinic owns
// the account. Zero dependencies: a small SMTP client on node:tls.
//
// The app password is stored sealed (AES-256-GCM). The key comes from the
// MAIL_SECRET environment variable when set, else from a key file kept in
// the data folder beside the database.
//
// SMTP_HOST / SMTP_PORT / SMTP_INSECURE exist only for local testing.
"use strict";
const tls = require("node:tls");
const net = require("node:net");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "..", "data");

function key() {
  if (process.env.MAIL_SECRET) return crypto.createHash("sha256").update(`doccare-mail:${process.env.MAIL_SECRET}`).digest();
  const file = path.join(DATA_DIR, ".mail-key");
  try { return Buffer.from(fs.readFileSync(file, "utf8").trim(), "hex"); } catch { /* make one */ }
  const k = crypto.randomBytes(32);
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(file, k.toString("hex"), { mode: 0o600 });
  return k;
}
function seal(text) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv("aes-256-gcm", key(), iv);
  const body = Buffer.concat([c.update(String(text), "utf8"), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), body]).toString("base64");
}
function unseal(sealed) {
  try {
    const b = Buffer.from(String(sealed || ""), "base64");
    const d = crypto.createDecipheriv("aes-256-gcm", key(), b.subarray(0, 12));
    d.setAuthTag(b.subarray(12, 28));
    return Buffer.concat([d.update(b.subarray(28)), d.final()]).toString("utf8");
  } catch { return ""; }
}

class MailError extends Error {}

// A header value, encoded when it isn't plain ASCII.
const encWord = (s) => (/^[\x20-\x7e]*$/.test(s) ? s : `=?UTF-8?B?${Buffer.from(s, "utf8").toString("base64")}?=`);
const addr = (name, email) => (name ? `${encWord(String(name).replace(/["\r\n]/g, ""))} <${email}>` : email);
const b64lines = (buf) => buf.toString("base64").replace(/.{1,76}/g, "$&\r\n");

function buildMessage({ from, fromName, to, replyTo, subject, text, attachment }) {
  const boundary = `----doccare-${crypto.randomBytes(12).toString("hex")}`;
  const domain = String(from).split("@")[1] || "localhost";
  const head = [
    `From: ${addr(fromName, from)}`,
    `To: ${to.join(", ")}`,
    replyTo ? `Reply-To: ${replyTo}` : "",
    `Subject: ${encWord(subject)}`,
    `Date: ${new Date().toUTCString().replace("GMT", "+0000")}`,
    `Message-ID: <${crypto.randomBytes(16).toString("hex")}@${domain}>`,
    "MIME-Version: 1.0",
    attachment ? `Content-Type: multipart/mixed; boundary="${boundary}"` : "Content-Type: text/plain; charset=utf-8",
    attachment ? "" : "Content-Transfer-Encoding: base64",
  ].filter(Boolean).join("\r\n");
  const textPart = b64lines(Buffer.from(String(text).replace(/\r?\n/g, "\r\n"), "utf8"));
  if (!attachment) return `${head}\r\n\r\n${textPart}`;
  const fname = encWord(attachment.name.replace(/["\r\n]/g, ""));
  return [
    head, "",
    `--${boundary}`,
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: base64", "",
    textPart,
    `--${boundary}`,
    `Content-Type: application/pdf; name="${fname}"`,
    `Content-Disposition: attachment; filename="${fname}"`,
    "Content-Transfer-Encoding: base64", "",
    b64lines(attachment.bytes),
    `--${boundary}--`, "",
  ].join("\r\n");
}

// Sends one message: { user, pass, from, fromName, to: [], bcc: [], replyTo, subject, text, attachment }.
function send(opts) {
  const host = process.env.SMTP_HOST || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT || 465);
  const rcpts = [...opts.to, ...(opts.bcc || [])];
  const message = buildMessage(opts);
  return new Promise((resolve, reject) => {
    let sock;
    try {
      sock = tls.connect({ host, port, ...(net.isIP(host) ? {} : { servername: host }), rejectUnauthorized: process.env.SMTP_INSECURE !== "1" });
    } catch (e) { return reject(new MailError(`Couldn't reach the mail server: ${e.message}`)); }
    sock.setTimeout(30000, () => { sock.destroy(); reject(new MailError("The mail server didn't answer in time. Please try again.")); });
    let buf = "", step = 0;
    const steps = [
      { expect: 220, send: () => `EHLO doccare` },
      { expect: 250, send: () => `AUTH PLAIN ${Buffer.from(`\0${opts.user}\0${opts.pass}`).toString("base64")}` },
      { expect: 235, send: () => `MAIL FROM:<${opts.from}>` },
      ...rcpts.map((r) => ({ expect: 250, send: () => `RCPT TO:<${r}>` })),
      { expect: 250, send: () => "DATA" },
      { expect: 354, send: () => `${message.replace(/\r\n\./g, "\r\n..")}\r\n.` },
      { expect: 250, send: () => "QUIT" },
    ];
    const fail = (code, text) => {
      sock.destroy();
      if (step === 2 || code === 535 || code === 534) return reject(new MailError("Gmail refused the sign-in. Check the sender address and its app password in Settings."));
      if (code === 550 || code === 553) return reject(new MailError(`An address was refused: ${text}`));
      reject(new MailError(`The mail server refused the email (${code}): ${text}`));
    };
    sock.on("data", (chunk) => {
      buf += chunk.toString("utf8");
      // A reply is complete when its last line is "NNN text" (no dash).
      const lines = buf.split("\r\n");
      if (lines[lines.length - 1] !== "") return;
      const last = lines[lines.length - 2] || "";
      if (!/^\d{3} /.test(last)) return;
      buf = "";
      const code = Number(last.slice(0, 3));
      if (step >= steps.length) { sock.end(); return resolve(); }
      if (code !== steps[step].expect) return fail(code, last.slice(4).trim());
      // MAIL FROM is followed by every RCPT; step indexes line up with steps.
      sock.write(steps[step].send() + "\r\n");
      step++;
    });
    sock.on("error", (e) => reject(new MailError(`Couldn't reach the mail server: ${e.message}`)));
  });
}

module.exports = { send, seal, unseal, buildMessage, MailError };
