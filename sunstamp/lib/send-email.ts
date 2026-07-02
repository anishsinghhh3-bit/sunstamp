import { resend } from "@/lib/resend";

// Resend's sandbox "onboarding@resend.dev" address works immediately with
// zero setup, but can only send to the email you signed up to Resend with.
// Once you verify your own domain in the Resend dashboard, replace this
// with something like "notifications@yourdomain.com" to email anyone.
const FROM_ADDRESS = "SunStamp <onboarding@resend.dev>";

function approvedEmailHtml({
  customerName,
  address,
  permitType,
}: {
  customerName: string;
  address: string;
  permitType: string;
}) {
  return `
    <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
      <h2 style="color: #16a34a;">✅ Permit Approved</h2>
      <p>The <strong>${permitType}</strong> permit for <strong>${customerName}</strong> (${address}) has been approved.</p>
      <p>You can now proceed with scheduling the installation.</p>
      <p style="color: #737373; font-size: 13px; margin-top: 24px;">Sent automatically by SunStamp.</p>
    </div>
  `;
}

function rejectedEmailHtml({
  customerName,
  address,
  permitType,
  reason,
}: {
  customerName: string;
  address: string;
  permitType: string;
  reason?: string | null;
}) {
  return `
    <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
      <h2 style="color: #dc2626;">⚠️ Permit Rejected</h2>
      <p>The <strong>${permitType}</strong> permit for <strong>${customerName}</strong> (${address}) was rejected.</p>
      ${reason ? `<p><strong>Reason:</strong> ${reason}</p>` : ""}
      <p>Log in to SunStamp to review the rejection and resubmit.</p>
      <p style="color: #737373; font-size: 13px; margin-top: 24px;">Sent automatically by SunStamp.</p>
    </div>
  `;
}

export async function sendPermitStatusEmail({
  to,
  status,
  customerName,
  address,
  permitType,
  rejectionReason,
}: {
  to: string;
  status: "APPROVED" | "REJECTED";
  customerName: string;
  address: string;
  permitType: string;
  rejectionReason?: string | null;
}) {
  const subject =
    status === "APPROVED"
      ? `Permit approved — ${customerName}`
      : `Permit rejected — ${customerName}`;

  const html =
    status === "APPROVED"
      ? approvedEmailHtml({ customerName, address, permitType })
      : rejectedEmailHtml({
          customerName,
          address,
          permitType,
          reason: rejectionReason,
        });

  try {
    await resend.emails.send({ from: FROM_ADDRESS, to, subject, html });
  } catch (err) {
    // Email failures shouldn't block the actual status update from saving —
    // log it and move on rather than throwing.
    console.error("Failed to send permit status email:", err);
  }
}
