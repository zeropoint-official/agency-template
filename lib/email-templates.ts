/**
 * Email templates for the contact form — HTML built to survive email
 * clients: table layout, inline styles, solid-color fallbacks under the
 * gradients. Visual language mirrors the site: ink background, mono
 * uppercase micro-labels, hairline ledger rows, violet→cyan accent,
 * paper-white CTA. Single-column throughout so mobile is the default
 * rendering, not an afterthought.
 */

export type ContactPayload = {
  name: string;
  business: string;
  email: string;
  phone: string;
  services: string[];
  budget: string;
  message: string;
};

/* ── palette (solid equivalents of the site's alpha-on-ink colors) ── */
const INK = "#08050f";
const PANEL = "#110c1d";
const HAIRLINE = "#251e36";
const WHITE = "#f4f2fa";
const MUTED = "#9d96b0";
const FAINT = "#6b6480";
const VIOLET = "#8b5cf6";
const CYAN = "#22d3ee";
const GRAD = `linear-gradient(90deg, ${VIOLET}, ${CYAN})`;

const FONT_SANS = "'Helvetica Neue', Helvetica, Arial, sans-serif";
const FONT_MONO = "'Courier New', Courier, monospace";
const FONT_SERIF = "Georgia, 'Times New Roman', serif";

export function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const nl2br = (s: string) => escapeHtml(s).replace(/\n/g, "<br />");

const microLabel = (text: string, color = FAINT) =>
  `<span style="font-family:${FONT_MONO};font-size:10px;letter-spacing:3px;text-transform:uppercase;color:${color};">${text}</span>`;

/* One hairline ledger row: micro-label over value. Stacked (not two
   columns) so it reads identically on a phone and a desktop client. */
function ledgerRow(label: string, valueHtml: string) {
  return `
    <tr>
      <td style="padding:16px 0;border-bottom:1px solid ${HAIRLINE};">
        ${microLabel(label)}
        <div style="margin-top:6px;font-family:${FONT_SANS};font-size:16px;line-height:1.55;color:${WHITE};">${valueHtml}</div>
      </td>
    </tr>`;
}

/* Shared shell: ink canvas, 600px centered column, VIVIA masthead with
   gradient hairline, footer strip. */
function shell(preheader: string, bodyHtml: string) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="color-scheme" content="dark" />
<meta name="supported-color-schemes" content="dark" />
<title>VIVIA</title>
<style>
  @media (max-width: 620px) {
    .container { width: 100% !important; }
    .px { padding-left: 22px !important; padding-right: 22px !important; }
    .headline { font-size: 26px !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background-color:${INK};">
  <!-- preheader (hidden preview text) -->
  <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">${escapeHtml(preheader)}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;</div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${INK};">
    <tr>
      <td align="center" style="padding:36px 12px;">
        <table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;">

          <!-- masthead -->
          <tr>
            <td class="px" style="padding:0 36px 22px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="font-family:${FONT_SANS};font-size:19px;font-weight:bold;letter-spacing:5px;color:${WHITE};">VIVIA<span style="color:${VIOLET};">.</span></td>
                  <td align="right">${microLabel("Brand studio", FAINT)}</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td class="px" style="padding:0 36px;">
              <div style="height:2px;line-height:2px;font-size:2px;background-color:${VIOLET};background-image:${GRAD};">&nbsp;</div>
            </td>
          </tr>

          ${bodyHtml}

          <!-- footer -->
          <tr>
            <td class="px" style="padding:26px 36px 8px;">
              <div style="height:1px;line-height:1px;font-size:1px;background-color:${HAIRLINE};">&nbsp;</div>
            </td>
          </tr>
          <tr>
            <td class="px" style="padding:14px 36px 0;">
              ${microLabel("VIVIA · Fort Lauderdale · South Florida")}
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function recapRows(p: ContactPayload) {
  const rows: string[] = [];
  if (p.services.length)
    rows.push(
      ledgerRow(
        "Interested in",
        p.services
          .map(
            (s) =>
              `<span style="display:inline-block;margin:3px 6px 3px 0;padding:6px 12px;border:1px solid ${HAIRLINE};font-family:${FONT_MONO};font-size:11px;letter-spacing:2px;text-transform:uppercase;color:${MUTED};">${escapeHtml(s)}</span>`
          )
          .join("")
      )
    );
  if (p.budget) rows.push(ledgerRow("Budget", escapeHtml(p.budget)));
  if (p.message)
    rows.push(
      ledgerRow(
        "The project",
        `<span style="font-family:${FONT_SERIF};font-style:italic;color:${MUTED};">&ldquo;${nl2br(p.message)}&rdquo;</span>`
      )
    );
  return rows.join("");
}

/* ── 1 · Admin notification ─────────────────────────────────────────── */

export function adminEmailHtml(p: ContactPayload) {
  const who = p.business ? `${p.name} · ${p.business}` : p.name;

  const body = `
    <tr>
      <td class="px" style="padding:34px 36px 6px;">
        ${microLabel("New lead — contact form", CYAN)}
        <h1 class="headline" style="margin:14px 0 0;font-family:${FONT_SANS};font-size:30px;line-height:1.1;font-weight:bold;letter-spacing:-0.5px;text-transform:uppercase;color:${WHITE};">${escapeHtml(who)}</h1>
      </td>
    </tr>
    <tr>
      <td class="px" style="padding:22px 36px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid ${HAIRLINE};">
          ${ledgerRow("Name", escapeHtml(p.name))}
          ${p.business ? ledgerRow("Business", escapeHtml(p.business)) : ""}
          ${ledgerRow("Email", `<a href="mailto:${escapeHtml(p.email)}" style="color:${CYAN};text-decoration:none;">${escapeHtml(p.email)}</a>`)}
          ${p.phone ? ledgerRow("Phone", `<a href="tel:${escapeHtml(p.phone)}" style="color:${WHITE};text-decoration:none;">${escapeHtml(p.phone)}</a>`) : ""}
          ${recapRows(p)}
        </table>
      </td>
    </tr>
    <tr>
      <td class="px" style="padding:30px 36px 6px;">
        <a href="mailto:${escapeHtml(p.email)}" style="display:block;background-color:${WHITE};color:${INK};font-family:${FONT_SANS};font-size:15px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;text-decoration:none;text-align:center;padding:18px 24px;">Reply to ${escapeHtml(p.name)} &nbsp;&#9670;</a>
      </td>
    </tr>`;

  return shell(`New lead: ${who}${p.budget ? ` · ${p.budget}` : ""}`, body);
}

export function adminEmailText(p: ContactPayload) {
  return [
    "NEW LEAD — CONTACT FORM",
    "",
    `Name: ${p.name}`,
    p.business && `Business: ${p.business}`,
    `Email: ${p.email}`,
    p.phone && `Phone: ${p.phone}`,
    p.services.length && `Interested in: ${p.services.join(", ")}`,
    p.budget && `Budget: ${p.budget}`,
    p.message && `\n${p.message}`,
  ]
    .filter(Boolean)
    .join("\n");
}

/* ── 2 · Lead confirmation ──────────────────────────────────────────── */

const NEXT_STEPS: [string, string][] = [
  ["01", "We read every word — no auto-triage, no ticket queue."],
  ["02", "You hear back from us within 24 hours, usually faster."],
  ["03", "We map your strategy session — free, no commitment."],
];

export function leadEmailHtml(p: ContactPayload) {
  const firstName = p.name.trim().split(/\s+/)[0] || p.name;

  const steps = NEXT_STEPS.map(
    ([n, text], i) => `
      <tr>
        <td style="padding:14px 0;${i < NEXT_STEPS.length - 1 ? `border-bottom:1px solid ${HAIRLINE};` : ""}">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td width="40" valign="top" style="font-family:${FONT_MONO};font-size:11px;letter-spacing:3px;color:${VIOLET};padding-top:2px;">${n}</td>
              <td style="font-family:${FONT_SANS};font-size:15px;line-height:1.6;color:${MUTED};">${text}</td>
            </tr>
          </table>
        </td>
      </tr>`
  ).join("");

  const recap = recapRows(p);

  const body = `
    <tr>
      <td class="px" style="padding:34px 36px 6px;">
        ${microLabel("Message received", CYAN)}
        <h1 class="headline" style="margin:14px 0 0;font-family:${FONT_SANS};font-size:30px;line-height:1.1;font-weight:bold;letter-spacing:-0.5px;text-transform:uppercase;color:${WHITE};">We&rsquo;re on it,<br />${escapeHtml(firstName)}.</h1>
      </td>
    </tr>
    <tr>
      <td class="px" style="padding:24px 36px 0;">
        <p style="margin:0;font-family:${FONT_SERIF};font-style:italic;font-size:18px;line-height:1.6;color:${MUTED};">&ldquo;Every dollar you invest in your brand matters &mdash; and we don&rsquo;t take that lightly. When we say yes, we go all in.&rdquo;</p>
      </td>
    </tr>
    <tr>
      <td class="px" style="padding:28px 36px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${PANEL};border:1px solid ${HAIRLINE};">
          <tr>
            <td style="padding:22px 24px;">
              ${microLabel("What happens next")}
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:6px;">
                ${steps}
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    ${
      recap
        ? `
    <tr>
      <td class="px" style="padding:30px 36px 0;">
        ${microLabel("What you sent us")}
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:8px;border-top:1px solid ${HAIRLINE};">
          ${recap}
        </table>
      </td>
    </tr>`
        : ""
    }
    <tr>
      <td class="px" style="padding:32px 36px 4px;">
        <p style="margin:0;font-family:${FONT_SANS};font-size:16px;font-weight:bold;color:${WHITE};">Teran Gilmette</p>
        <p style="margin:5px 0 0;">${microLabel("Founder · VIVIA")}</p>
      </td>
    </tr>`;

  return shell(
    `We got your message, ${firstName} — expect a reply within 24 hours.`,
    body
  );
}

export function leadEmailText(p: ContactPayload) {
  const firstName = p.name.trim().split(/\s+/)[0] || p.name;
  return [
    `We're on it, ${firstName}.`,
    "",
    "Your message just landed with us. Here's what happens next:",
    "",
    ...NEXT_STEPS.map(([n, t]) => `${n} — ${t}`),
    "",
    "— Teran Gilmette",
    "Founder · VIVIA · Fort Lauderdale, South Florida",
  ].join("\n");
}
