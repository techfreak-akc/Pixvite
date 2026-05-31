// lib/emails.ts
// All transactional email templates for Pixvite, sent via Resend.

import { resend, RESEND_FROM } from './resend'

// ---------------------------------------------------------------------------
// 1. RSVP notification to host
// ---------------------------------------------------------------------------

export async function sendRsvpNotification(params: {
  hostEmail: string
  hostName: string
  childName: string
  guestName: string
  attending: boolean
  guestCount: number
  message?: string
  totalRsvps: number
  dashboardUrl: string
}): Promise<void> {
  const {
    hostEmail,
    hostName,
    childName,
    guestName,
    attending,
    guestCount,
    message,
    totalRsvps,
    dashboardUrl,
  } = params

  const attendingText = attending
    ? `<strong style="color:#16a34a;">Yes, attending</strong> (${guestCount} ${guestCount === 1 ? 'guest' : 'guests'})`
    : `<strong style="color:#dc2626;">Not attending</strong>`

  const messageRow = message
    ? `
      <tr>
        <td style="padding:8px 0;color:#6b7280;font-size:14px;">Message</td>
        <td style="padding:8px 0;font-size:14px;">${escapeHtml(message)}</td>
      </tr>`
    : ''

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f9fafb;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9fafb;padding:40px 0;">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,0.08);">
        <tr><td style="background:#7c3aed;padding:32px 40px;">
          <p style="margin:0;font-size:22px;font-weight:700;color:#ffffff;">Pixvite</p>
        </td></tr>
        <tr><td style="padding:40px;">
          <p style="margin:0 0 8px;font-size:20px;font-weight:700;color:#111827;">New RSVP for ${escapeHtml(childName)}'s party!</p>
          <p style="margin:0 0 24px;font-size:15px;color:#6b7280;">Hi ${escapeHtml(hostName)}, here's the latest update.</p>
          <table width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e5e7eb;">
            <tr>
              <td style="padding:12px 0;color:#6b7280;font-size:14px;width:140px;">Guest</td>
              <td style="padding:12px 0;font-size:14px;font-weight:600;">${escapeHtml(guestName)}</td>
            </tr>
            <tr style="background:#f9fafb;">
              <td style="padding:12px 0 12px 8px;color:#6b7280;font-size:14px;">Status</td>
              <td style="padding:12px 0;font-size:14px;">${attendingText}</td>
            </tr>
            ${messageRow}
            <tr>
              <td style="padding:12px 0;color:#6b7280;font-size:14px;">Total RSVPs</td>
              <td style="padding:12px 0;font-size:14px;font-weight:600;">${totalRsvps}</td>
            </tr>
          </table>
          <div style="margin-top:32px;text-align:center;">
            <a href="${dashboardUrl}" style="display:inline-block;background:#7c3aed;color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:8px;font-size:15px;font-weight:600;">View Dashboard</a>
          </div>
        </td></tr>
        <tr><td style="padding:24px 40px;border-top:1px solid #e5e7eb;text-align:center;font-size:12px;color:#9ca3af;">
          Pixvite &mdash; Beautiful birthday party invites
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`

  try {
    await resend.emails.send({
      from: RESEND_FROM,
      to: hostEmail,
      subject: `🎉 ${guestName} is coming to ${childName}'s party!`,
      html,
    })
  } catch (err) {
    console.error('[sendRsvpNotification] Failed to send email:', err)
  }
}

// ---------------------------------------------------------------------------
// 2. Invite published confirmation (after Stripe payment)
// ---------------------------------------------------------------------------

export async function sendInvitePublished(params: {
  hostEmail: string
  hostName: string
  childName: string
  inviteUrl: string
  dashboardUrl: string
  whatsappText: string
}): Promise<void> {
  const { hostEmail, hostName, childName, inviteUrl, dashboardUrl, whatsappText } = params

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(whatsappText)}`

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f9fafb;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9fafb;padding:40px 0;">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,0.08);">
        <tr><td style="background:#7c3aed;padding:32px 40px;">
          <p style="margin:0;font-size:22px;font-weight:700;color:#ffffff;">Pixvite</p>
        </td></tr>
        <tr><td style="padding:40px;">
          <p style="margin:0 0 8px;font-size:20px;font-weight:700;color:#111827;">Your invite for ${escapeHtml(childName)}'s party is live!</p>
          <p style="margin:0 0 24px;font-size:15px;color:#6b7280;">Hi ${escapeHtml(hostName)}, your invite page is ready to share. Start collecting RSVPs now!</p>

          <div style="background:#f3f4f6;border-radius:8px;padding:16px;margin-bottom:24px;word-break:break-all;">
            <p style="margin:0 0 4px;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:0.05em;">Your invite link</p>
            <a href="${inviteUrl}" style="color:#7c3aed;font-size:14px;font-weight:600;text-decoration:none;">${inviteUrl}</a>
          </div>

          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td style="padding-right:8px;" width="50%">
                <a href="${inviteUrl}" style="display:block;text-align:center;background:#7c3aed;color:#ffffff;text-decoration:none;padding:14px 16px;border-radius:8px;font-size:14px;font-weight:600;">View Invite</a>
              </td>
              <td style="padding-left:8px;" width="50%">
                <a href="${whatsappUrl}" style="display:block;text-align:center;background:#25d366;color:#ffffff;text-decoration:none;padding:14px 16px;border-radius:8px;font-size:14px;font-weight:600;">Share on WhatsApp</a>
              </td>
            </tr>
          </table>

          <div style="margin-top:16px;text-align:center;">
            <a href="${dashboardUrl}" style="color:#7c3aed;font-size:14px;text-decoration:none;">Go to Dashboard &rarr;</a>
          </div>
        </td></tr>
        <tr><td style="padding:24px 40px;border-top:1px solid #e5e7eb;text-align:center;font-size:12px;color:#9ca3af;">
          Pixvite &mdash; Beautiful birthday party invites
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`

  try {
    await resend.emails.send({
      from: RESEND_FROM,
      to: hostEmail,
      subject: "Your invite is live! Share it now 🎈",
      html,
    })
  } catch (err) {
    console.error('[sendInvitePublished] Failed to send email:', err)
  }
}

// ---------------------------------------------------------------------------
// 3. RSVP confirmation to guest (attending=true only, if guest email provided)
// ---------------------------------------------------------------------------

export async function sendGuestConfirmation(params: {
  guestEmail: string
  guestName: string
  childName: string
  partyDate: string
  partyTime: string
  partyLocation: string
  inviteUrl: string
}): Promise<void> {
  const { guestEmail, guestName, childName, partyDate, partyTime, partyLocation, inviteUrl } =
    params

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f9fafb;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9fafb;padding:40px 0;">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,0.08);">
        <tr><td style="background:#7c3aed;padding:32px 40px;">
          <p style="margin:0;font-size:22px;font-weight:700;color:#ffffff;">Pixvite</p>
        </td></tr>
        <tr><td style="padding:40px;">
          <p style="margin:0 0 8px;font-size:20px;font-weight:700;color:#111827;">You're going to ${escapeHtml(childName)}'s birthday party!</p>
          <p style="margin:0 0 24px;font-size:15px;color:#6b7280;">Hi ${escapeHtml(guestName)}, your RSVP is confirmed. Here are the party details:</p>

          <table width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e5e7eb;">
            <tr>
              <td style="padding:12px 0;color:#6b7280;font-size:14px;width:120px;">Date</td>
              <td style="padding:12px 0;font-size:14px;font-weight:600;">${escapeHtml(partyDate)}</td>
            </tr>
            <tr style="background:#f9fafb;">
              <td style="padding:12px 0 12px 8px;color:#6b7280;font-size:14px;">Time</td>
              <td style="padding:12px 0;font-size:14px;font-weight:600;">${escapeHtml(partyTime)}</td>
            </tr>
            <tr>
              <td style="padding:12px 0;color:#6b7280;font-size:14px;">Location</td>
              <td style="padding:12px 0;font-size:14px;font-weight:600;">${escapeHtml(partyLocation)}</td>
            </tr>
          </table>

          <div style="margin-top:32px;text-align:center;">
            <a href="${inviteUrl}" style="display:inline-block;background:#7c3aed;color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:8px;font-size:15px;font-weight:600;">View Invite</a>
          </div>
        </td></tr>
        <tr><td style="padding:24px 40px;border-top:1px solid #e5e7eb;text-align:center;font-size:12px;color:#9ca3af;">
          Pixvite &mdash; Beautiful birthday party invites
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`

  try {
    await resend.emails.send({
      from: RESEND_FROM,
      to: guestEmail,
      subject: `You're going to ${childName}'s birthday party! 🎂`,
      html,
    })
  } catch (err) {
    console.error('[sendGuestConfirmation] Failed to send email:', err)
  }
}

// ---------------------------------------------------------------------------
// 4. Dashboard expiry warning to host
// ---------------------------------------------------------------------------

export async function sendExpiryWarning(params: {
  hostEmail: string
  hostName: string
  childName: string
  expiresAt: string
  upgradeUrl: string
}): Promise<void> {
  const { hostEmail, hostName, childName, expiresAt, upgradeUrl } = params

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f9fafb;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9fafb;padding:40px 0;">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,0.08);">
        <tr><td style="background:#7c3aed;padding:32px 40px;">
          <p style="margin:0;font-size:22px;font-weight:700;color:#ffffff;">Pixvite</p>
        </td></tr>
        <tr><td style="padding:40px;">
          <p style="margin:0 0 8px;font-size:20px;font-weight:700;color:#111827;">Your dashboard is expiring soon</p>
          <p style="margin:0 0 24px;font-size:15px;color:#6b7280;">Hi ${escapeHtml(hostName)}, your Pixvite dashboard for <strong>${escapeHtml(childName)}'s party</strong> will expire on <strong>${escapeHtml(expiresAt)}</strong>.</p>

          <div style="background:#fef3c7;border:1px solid #fcd34d;border-radius:8px;padding:16px;margin-bottom:24px;">
            <p style="margin:0;font-size:14px;color:#92400e;">After expiry, your invite page and RSVP data will no longer be accessible. Upgrade to keep everything.</p>
          </div>

          <p style="font-size:15px;color:#374151;margin:0 0 24px;">Upgrade now to keep your dashboard active and unlock additional features like photo uploads, the TV photo wall, and more.</p>

          <div style="text-align:center;">
            <a href="${upgradeUrl}" style="display:inline-block;background:#7c3aed;color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:8px;font-size:15px;font-weight:600;">Upgrade My Plan</a>
          </div>
        </td></tr>
        <tr><td style="padding:24px 40px;border-top:1px solid #e5e7eb;text-align:center;font-size:12px;color:#9ca3af;">
          Pixvite &mdash; Beautiful birthday party invites
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`

  try {
    await resend.emails.send({
      from: RESEND_FROM,
      to: hostEmail,
      subject: 'Your Pixvite dashboard expires in 3 days',
      html,
    })
  } catch (err) {
    console.error('[sendExpiryWarning] Failed to send email:', err)
  }
}

// ---------------------------------------------------------------------------
// 5. Party created — sent immediately on creation for all plans
//    Includes personal access link so the host can always find their parties
// ---------------------------------------------------------------------------

export async function sendPartyCreated(params: {
  hostEmail: string
  hostName: string
  childName: string
  inviteUrl: string
  dashboardUrl: string
  accessLink: string
}): Promise<void> {
  const { hostEmail, hostName, childName, inviteUrl, dashboardUrl, accessLink } = params

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f9fafb;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9fafb;padding:40px 0;">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,0.08);">
        <tr><td style="background:#C85A08;padding:32px 40px;">
          <p style="margin:0;font-size:22px;font-weight:700;color:#ffffff;font-family:Georgia,serif;">Pixvite</p>
        </td></tr>
        <tr><td style="padding:40px;">
          <p style="margin:0 0 8px;font-size:20px;font-weight:700;color:#1A1827;font-family:Georgia,serif;">🎉 ${escapeHtml(childName)}'s invite is ready!</p>
          <p style="margin:0 0 28px;font-size:15px;color:#6b7280;">Hi ${escapeHtml(hostName)}, your party invite is live. Share it with your guests and start collecting RSVPs.</p>

          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td style="padding-right:8px;" width="50%">
                <a href="${inviteUrl}" style="display:block;text-align:center;background:#C85A08;color:#ffffff;text-decoration:none;padding:14px 16px;border-radius:8px;font-size:14px;font-weight:600;">View Invite</a>
              </td>
              <td style="padding-left:8px;" width="50%">
                <a href="${dashboardUrl}" style="display:block;text-align:center;background:#1A1827;color:#ffffff;text-decoration:none;padding:14px 16px;border-radius:8px;font-size:14px;font-weight:600;">Dashboard</a>
              </td>
            </tr>
          </table>

          <div style="margin-top:32px;background:#FFF8F4;border:1.5px solid rgba(200,90,8,0.2);border-radius:10px;padding:20px 24px;">
            <p style="margin:0 0 6px;font-size:13px;font-weight:700;color:#C85A08;text-transform:uppercase;letter-spacing:0.08em;">🔖 Your personal link</p>
            <p style="margin:0 0 14px;font-size:14px;color:#6b7280;line-height:1.5;">Bookmark this link — click it anytime to instantly access all your Pixvite parties without logging in.</p>
            <a href="${accessLink}" style="display:block;background:#ffffff;border:1px solid rgba(200,90,8,0.25);border-radius:8px;padding:12px 16px;font-size:13px;color:#C85A08;text-decoration:none;word-break:break-all;font-weight:600;">${accessLink}</a>
            <p style="margin:10px 0 0;font-size:12px;color:#9ca3af;">Treat this like a password — anyone with this link can see your parties.</p>
          </div>
        </td></tr>
        <tr><td style="padding:24px 40px;border-top:1px solid #e5e7eb;text-align:center;font-size:12px;color:#9ca3af;">
          Pixvite &mdash; Beautiful birthday party invites
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`

  try {
    await resend.emails.send({
      from: RESEND_FROM,
      to: hostEmail,
      subject: `🎈 ${childName}'s invite is ready — save your personal link`,
      html,
    })
  } catch (err) {
    console.error('[sendPartyCreated] Failed to send email:', err)
  }
}

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}
