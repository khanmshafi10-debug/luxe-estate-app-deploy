/**
 * LUXE ESTATE — Email service (Nodemailer + Gmail SMTP)
 * --------------------------------------------------------------
 * Sends branded transactional emails. Used by server.js after signup.
 *
 * Setup (one-time):
 *   1. The sending Gmail account must have 2-Step Verification ON.
 *   2. Create an "App Password" at https://myaccount.google.com/apppasswords
 *   3. Put the values in .env.local:
 *        SMTP_USER=khanmshafi10@gmail.com
 *        SMTP_PASS=<16-char app password, no spaces>
 *        MAIL_FROM_NAME=Luxe Estate
 *
 * If SMTP credentials are missing, the app still runs — emails are
 * simply skipped with a console warning (signup never breaks).
 */

const nodemailer = require('nodemailer');

const SMTP_USER      = process.env.SMTP_USER || '';
const SMTP_PASS      = process.env.SMTP_PASS || '';
const MAIL_FROM_NAME = process.env.MAIL_FROM_NAME || 'Luxe Estate';
const SITE_URL       = process.env.SITE_URL || 'http://localhost:3000';
/* Inbox that receives enquiry/contact notifications. Falls back to the sender. */
const ADMIN_EMAIL    = process.env.ADMIN_EMAIL || SMTP_USER;

/* ── Brand palette ── */
const GOLD = '#c9a96e';
const INK  = '#0a0a0e';

let transporter = null;
let mailerReady = false;

/* ── Build the transporter once ── */
function getTransporter() {
  if (transporter) return transporter;
  if (!SMTP_USER || !SMTP_PASS) return null;

  transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true, // SSL
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return transporter;
}

/**
 * Verify SMTP connection at startup so problems surface immediately.
 * Call once when the server boots. Never throws.
 */
async function verifyMailer() {
  const tx = getTransporter();
  if (!tx) {
    console.warn('⚠️   Email disabled — set SMTP_USER and SMTP_PASS in .env.local to enable welcome emails.');
    mailerReady = false;
    return false;
  }
  try {
    await tx.verify();
    mailerReady = true;
    console.log('📧  Email service ready → sending as', SMTP_USER);
    return true;
  } catch (e) {
    mailerReady = false;
    console.error('❌  Email service failed to connect:', e.message);
    console.error('    → Check that SMTP_USER is correct and SMTP_PASS is a valid Gmail App Password.');
    return false;
  }
}

/* ── Professional, email-client-safe HTML (table layout + inline styles) ── */
function welcomeTemplate({ firstName, tier, siteUrl }) {
  const base      = (siteUrl || SITE_URL).replace(/\/+$/, '');
  const name      = firstName || 'Valued Member';
  const tierName  = (tier || 'elite').charAt(0).toUpperCase() + (tier || 'elite').slice(1);
  const year      = new Date().getFullYear();

  const perks = [
    ['🏛', '2,400+ Verified Estates', 'Curated access to the world’s most exceptional private residences.'],
    ['🎩', '24/7 Personal Concierge', 'A dedicated advisor on call, in any timezone, at any hour.'],
    ['✈️', 'Exclusive Global Access', 'Off-market opportunities across 48 countries, before anyone else.'],
    ['📈', 'Investment Intelligence', 'Private market insight to grow and protect your portfolio.'],
  ];

  const perkRows = perks.map(([icon, title, desc]) => `
    <tr>
      <td style="padding:14px 0;border-bottom:1px solid rgba(201,169,110,0.12);">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
          <tr>
            <td width="44" valign="top" style="font-size:22px;line-height:1;padding-top:2px;">${icon}</td>
            <td valign="top">
              <div style="font-family:Georgia,'Times New Roman',serif;font-size:17px;color:#f0ece4;margin:0 0 4px;letter-spacing:.3px;">${title}</div>
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:#9a958c;margin:0;">${desc}</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>`).join('');

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Welcome to Luxe Estate</title>
</head>
<body style="margin:0;padding:0;background:#000000;-webkit-text-size-adjust:100%;">
  <!-- Preheader (hidden) -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;height:0;width:0;">
    Welcome to Luxe Estate, ${name} — your private membership is now active.
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#000000;">
    <tr>
      <td align="center" style="padding:32px 16px;">

        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background:${INK};border:1px solid rgba(201,169,110,0.18);border-radius:14px;overflow:hidden;">

          <!-- Logo / Header -->
          <tr>
            <td align="center" style="padding:40px 40px 8px;">
              <div style="font-family:Georgia,'Times New Roman',serif;font-size:26px;letter-spacing:6px;color:#f0ece4;font-weight:normal;">
                LUXE <span style="color:${GOLD};">ESTATE</span>
              </div>
              <div style="width:46px;height:2px;background:${GOLD};margin:14px auto 0;"></div>
            </td>
          </tr>

          <!-- Hero -->
          <tr>
            <td align="center" style="padding:30px 40px 8px;">
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:${GOLD};margin-bottom:18px;">
                Membership Confirmed
              </div>
              <h1 style="font-family:Georgia,'Times New Roman',serif;font-weight:normal;font-size:34px;line-height:1.25;color:#f0ece4;margin:0 0 14px;">
                Welcome, ${name}.
              </h1>
              <p style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.75;color:#a8a39a;margin:0 auto;max-width:430px;">
                Your account is now active. You have joined a private network of discerning clients with access to the world&rsquo;s most extraordinary residences and experiences.
              </p>
            </td>
          </tr>

          <!-- Tier badge -->
          <tr>
            <td align="center" style="padding:24px 40px 8px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="background:linear-gradient(135deg,rgba(201,169,110,0.16),rgba(201,169,110,0.04));border:1px solid rgba(201,169,110,0.35);border-radius:40px;padding:10px 26px;">
                    <span style="font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:${GOLD};">
                      ${tierName} Membership &nbsp;&bull;&nbsp; Verified
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td align="center" style="padding:30px 40px 10px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center" style="border-radius:6px;background:${GOLD};">
                    <a href="${base}/properties" target="_blank"
                       style="display:inline-block;font-family:Arial,Helvetica,sans-serif;font-size:14px;letter-spacing:1px;text-transform:uppercase;color:#0a0a0e;text-decoration:none;font-weight:bold;padding:15px 40px;border-radius:6px;">
                      Explore Your Collection
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Divider -->
          <tr><td style="padding:18px 40px 0;"><div style="height:1px;background:rgba(201,169,110,0.14);"></div></td></tr>

          <!-- Perks -->
          <tr>
            <td style="padding:14px 40px 8px;">
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:${GOLD};margin:10px 0 6px;">
                What awaits you
              </div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                ${perkRows}
              </table>
            </td>
          </tr>

          <!-- Concierge line -->
          <tr>
            <td align="center" style="padding:28px 40px 36px;">
              <p style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:15px;line-height:1.7;color:#cfc8ba;margin:0 auto;max-width:420px;">
                &ldquo;From this moment, every door is open. Your dedicated concierge is ready whenever you are.&rdquo;
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#070709;padding:26px 40px;border-top:1px solid rgba(201,169,110,0.12);">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center">
                    <div style="font-family:Georgia,'Times New Roman',serif;font-size:16px;letter-spacing:4px;color:#f0ece4;margin-bottom:8px;">
                      LUXE <span style="color:${GOLD};">ESTATE</span>
                    </div>
                    <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.8;color:#6e6a62;">
                      Private Residences &bull; Global Concierge &bull; Investment Advisory<br>
                      You are receiving this email because an account was created with this address.<br>
                      &copy; ${year} Luxe Estate. All rights reserved.
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>
</body>
</html>`;
}

/* ── Plain-text fallback (for clients that block HTML) ── */
function welcomeText({ firstName, tier, siteUrl }) {
  const base     = (siteUrl || SITE_URL).replace(/\/+$/, '');
  const name     = firstName || 'Valued Member';
  const tierName = (tier || 'elite').charAt(0).toUpperCase() + (tier || 'elite').slice(1);
  return [
    `LUXE ESTATE`,
    `Membership Confirmed`,
    ``,
    `Welcome, ${name}.`,
    ``,
    `Your account is now active. You have joined a private network of discerning`,
    `clients with access to the world's most extraordinary residences and experiences.`,
    ``,
    `Membership tier: ${tierName} (Verified)`,
    ``,
    `What awaits you:`,
    `  - 2,400+ Verified Estates`,
    `  - 24/7 Personal Concierge`,
    `  - Exclusive Global Access across 48 countries`,
    `  - Investment Intelligence`,
    ``,
    `Explore your collection: ${base}/properties`,
    ``,
    `From this moment, every door is open. Your dedicated concierge is ready whenever you are.`,
    ``,
    `© ${new Date().getFullYear()} Luxe Estate. All rights reserved.`,
    `You are receiving this email because an account was created with this address.`,
  ].join('\n');
}

/**
 * Send the welcome email. Never throws — returns { sent: bool, skipped?, error? }.
 * Safe to call without awaiting; signup will not break if email fails.
 */
async function sendWelcomeEmail({ to, firstName, tier, siteUrl }) {
  const tx = getTransporter();
  if (!tx) {
    console.warn('⚠️   Welcome email skipped (SMTP not configured) →', to);
    return { sent: false, skipped: true };
  }
  try {
    const info = await tx.sendMail({
      from: `"${MAIL_FROM_NAME}" <${SMTP_USER}>`,
      to,
      subject: `Welcome to Luxe Estate, ${firstName || 'Member'} — your membership is active`,
      text: welcomeText({ firstName, tier, siteUrl }),
      html: welcomeTemplate({ firstName, tier, siteUrl }),
    });
    console.log('📧  Welcome email sent →', to, '| id:', info.messageId);
    return { sent: true, messageId: info.messageId };
  } catch (e) {
    console.error('❌  Welcome email failed →', to, '|', e.message);
    return { sent: false, error: e.message };
  }
}

/* ── Escape user-supplied values before putting them in HTML ── */
function esc(v) {
  return String(v == null ? '' : v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/**
 * Admin notification — sent to YOU when a visitor submits any form.
 * `kind`   : short label, e.g. "Contact Enquiry"
 * `fields` : ordered object of { Label: value } shown as a clean table
 */
function enquiryTemplate({ kind, fields }) {
  const when = new Date().toLocaleString('en-GB', { dateStyle: 'full', timeStyle: 'short' });

  const rows = Object.entries(fields)
    .filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== '')
    .map(([label, value]) => `
      <tr>
        <td style="padding:12px 16px;border-bottom:1px solid rgba(201,169,110,0.12);font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:${GOLD};white-space:nowrap;vertical-align:top;width:160px;">${esc(label)}</td>
        <td style="padding:12px 16px;border-bottom:1px solid rgba(201,169,110,0.12);font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#f0ece4;">${esc(value).replace(/\n/g, '<br>')}</td>
      </tr>`).join('');

  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#000000;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#000000;">
    <tr><td align="center" style="padding:28px 16px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background:${INK};border:1px solid rgba(201,169,110,0.18);border-radius:14px;overflow:hidden;">
        <tr><td style="padding:28px 32px 6px;">
          <div style="font-family:Georgia,'Times New Roman',serif;font-size:20px;letter-spacing:4px;color:#f0ece4;">LUXE <span style="color:${GOLD};">ESTATE</span></div>
        </td></tr>
        <tr><td style="padding:6px 32px 0;">
          <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:${GOLD};">New Submission</div>
          <h1 style="font-family:Georgia,'Times New Roman',serif;font-weight:normal;font-size:26px;color:#f0ece4;margin:8px 0 4px;">${esc(kind)}</h1>
          <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#8a857c;">${esc(when)}</div>
        </td></tr>
        <tr><td style="padding:20px 32px 8px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#070709;border:1px solid rgba(201,169,110,0.14);border-radius:10px;overflow:hidden;">
            ${rows}
          </table>
        </td></tr>
        <tr><td style="padding:18px 32px 30px;">
          <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.7;color:#6e6a62;">
            Reply directly to this email to respond to the client.<br>
            This notification was generated automatically by your Luxe Estate website.
          </div>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
}

function enquiryText({ kind, fields }) {
  const lines = [`LUXE ESTATE — New ${kind}`, ''];
  for (const [label, value] of Object.entries(fields)) {
    if (value === undefined || value === null || String(value).trim() === '') continue;
    lines.push(`${label}: ${String(value)}`);
  }
  lines.push('', `Received: ${new Date().toLocaleString()}`);
  return lines.join('\n');
}

/**
 * Send an admin notification. Never throws.
 * `replyTo` lets you hit "Reply" and answer the client directly.
 */
async function sendEnquiryNotification({ kind, fields, replyTo }) {
  const tx = getTransporter();
  if (!tx) {
    console.warn(`⚠️   ${kind} notification skipped (SMTP not configured).`);
    return { sent: false, skipped: true };
  }
  try {
    const info = await tx.sendMail({
      from: `"Luxe Estate Notifications" <${SMTP_USER}>`,
      to: ADMIN_EMAIL,
      replyTo: replyTo || undefined,
      subject: `New ${kind}: ${fields.Name || fields.Email || 'website submission'}`,
      text: enquiryText({ kind, fields }),
      html: enquiryTemplate({ kind, fields }),
    });
    console.log(`📨  ${kind} notification sent → ${ADMIN_EMAIL} | id:`, info.messageId);
    return { sent: true, messageId: info.messageId };
  } catch (e) {
    console.error(`❌  ${kind} notification failed →`, e.message);
    return { sent: false, error: e.message };
  }
}

/* ── Shared branded shell for simple transactional emails ── */
function emailShell({ eyebrow, heading, bodyHtml, footerNote }) {
  const year = new Date().getFullYear();
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#000000;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#000000;">
    <tr><td align="center" style="padding:32px 16px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background:${INK};border:1px solid rgba(201,169,110,0.18);border-radius:14px;overflow:hidden;">
        <tr><td align="center" style="padding:40px 40px 8px;">
          <div style="font-family:Georgia,'Times New Roman',serif;font-size:24px;letter-spacing:5px;color:#f0ece4;">LUXE <span style="color:${GOLD};">ESTATE</span></div>
          <div style="width:44px;height:2px;background:${GOLD};margin:14px auto 0;"></div>
        </td></tr>
        <tr><td align="center" style="padding:26px 44px 4px;">
          <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:${GOLD};margin-bottom:14px;">${eyebrow}</div>
          <h1 style="font-family:Georgia,'Times New Roman',serif;font-weight:normal;font-size:28px;line-height:1.3;color:#f0ece4;margin:0 0 18px;">${heading}</h1>
        </td></tr>
        <tr><td style="padding:0 44px 8px;">${bodyHtml}</td></tr>
        <tr><td style="background:#070709;padding:24px 44px;border-top:1px solid rgba(201,169,110,0.12);margin-top:20px;">
          <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.8;color:#6e6a62;text-align:center;">
            ${footerNote || ''}
            &copy; ${year} Luxe Estate. All rights reserved.
          </div>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
}

/* ── Password reset request ── */
function passwordResetTemplate({ firstName, resetUrl }) {
  const name = firstName || 'there';
  const body = `
    <p style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.75;color:#a8a39a;margin:0 0 22px;text-align:center;">
      Hello ${esc(name)}, we received a request to reset the password for your Luxe Estate account.
      Click the button below to choose a new password. <strong style="color:#cfc8ba;">This link expires in 1 hour.</strong>
    </p>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto 24px;"><tr>
      <td align="center" style="border-radius:6px;background:${GOLD};">
        <a href="${resetUrl}" target="_blank" style="display:inline-block;font-family:Arial,Helvetica,sans-serif;font-size:14px;letter-spacing:1px;text-transform:uppercase;color:#0a0a0e;text-decoration:none;font-weight:bold;padding:15px 42px;border-radius:6px;">Reset My Password</a>
      </td>
    </tr></table>
    <p style="font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.7;color:#8a857c;margin:0 0 6px;text-align:center;">
      If the button doesn't work, copy and paste this link into your browser:
    </p>
    <p style="font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:${GOLD};margin:0 0 22px;text-align:center;word-break:break-all;">${resetUrl}</p>
    <p style="font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.7;color:#6e6a62;margin:0 0 12px;text-align:center;">
      Didn't request this? You can safely ignore this email — your password will not change.
    </p>`;
  return emailShell({ eyebrow: 'Password Reset', heading: 'Reset your password', bodyHtml: body });
}
function passwordResetText({ firstName, resetUrl }) {
  return [
    `LUXE ESTATE — Password Reset`, ``,
    `Hello ${firstName || 'there'},`, ``,
    `We received a request to reset your Luxe Estate password.`,
    `Open this link to choose a new password (expires in 1 hour):`, ``,
    resetUrl, ``,
    `Didn't request this? You can safely ignore this email — your password will not change.`,
  ].join('\n');
}

/* ── Password changed confirmation ── */
function passwordChangedTemplate({ firstName, siteUrl }) {
  const name = firstName || 'there';
  const base = (siteUrl || SITE_URL).replace(/\/+$/, '');
  const body = `
    <p style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.75;color:#a8a39a;margin:0 0 22px;text-align:center;">
      Hello ${esc(name)}, this is a confirmation that the password for your Luxe Estate account was just changed successfully.
    </p>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto 24px;"><tr>
      <td align="center" style="border-radius:6px;background:${GOLD};">
        <a href="${base}/login" target="_blank" style="display:inline-block;font-family:Arial,Helvetica,sans-serif;font-size:14px;letter-spacing:1px;text-transform:uppercase;color:#0a0a0e;text-decoration:none;font-weight:bold;padding:15px 42px;border-radius:6px;">Sign In</a>
      </td>
    </tr></table>
    <p style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.7;color:#e98080;margin:0;text-align:center;">
      If you did <strong>not</strong> make this change, please contact us immediately — your account may be at risk.
    </p>`;
  return emailShell({ eyebrow: 'Security Notice', heading: 'Your password was changed', bodyHtml: body });
}
function passwordChangedText({ firstName, siteUrl }) {
  const base = (siteUrl || SITE_URL).replace(/\/+$/, '');
  return [
    `LUXE ESTATE — Security Notice`, ``,
    `Hello ${firstName || 'there'},`, ``,
    `This confirms the password for your Luxe Estate account was just changed.`,
    `Sign in: ${base}/login`, ``,
    `If you did NOT make this change, please contact us immediately.`,
  ].join('\n');
}

async function sendPasswordResetEmail({ to, firstName, resetUrl }) {
  const tx = getTransporter();
  if (!tx) { console.warn('⚠️   Password reset email skipped (SMTP not configured) →', to); return { sent: false, skipped: true }; }
  try {
    const info = await tx.sendMail({
      from: `"${MAIL_FROM_NAME}" <${SMTP_USER}>`,
      to,
      subject: 'Reset your Luxe Estate password',
      text: passwordResetText({ firstName, resetUrl }),
      html: passwordResetTemplate({ firstName, resetUrl }),
    });
    console.log('📧  Password reset email sent →', to, '| id:', info.messageId);
    return { sent: true, messageId: info.messageId };
  } catch (e) {
    console.error('❌  Password reset email failed →', to, '|', e.message);
    return { sent: false, error: e.message };
  }
}

async function sendPasswordChangedEmail({ to, firstName, siteUrl }) {
  const tx = getTransporter();
  if (!tx) { console.warn('⚠️   Password-changed email skipped (SMTP not configured) →', to); return { sent: false, skipped: true }; }
  try {
    const info = await tx.sendMail({
      from: `"${MAIL_FROM_NAME}" <${SMTP_USER}>`,
      to,
      subject: 'Your Luxe Estate password was changed',
      text: passwordChangedText({ firstName, siteUrl }),
      html: passwordChangedTemplate({ firstName, siteUrl }),
    });
    console.log('📧  Password-changed email sent →', to, '| id:', info.messageId);
    return { sent: true, messageId: info.messageId };
  } catch (e) {
    console.error('❌  Password-changed email failed →', to, '|', e.message);
    return { sent: false, error: e.message };
  }
}

module.exports = {
  sendWelcomeEmail, sendEnquiryNotification, sendPasswordResetEmail, sendPasswordChangedEmail, verifyMailer,
  welcomeTemplate, welcomeText, enquiryTemplate, enquiryText,
  passwordResetTemplate, passwordChangedTemplate,
};
