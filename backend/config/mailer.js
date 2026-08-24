const nodemailer = require('nodemailer');

let transporter = null;

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 465,
      secure: process.env.SMTP_SECURE !== 'false',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
  }
  return transporter;
}

function isMailConfigured() {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS &&
    !process.env.SMTP_USER.includes('your_') && !process.env.SMTP_PASS.includes('your_'));
}

async function sendPasswordResetEmail(toEmail, resetLink) {
  const mailOptions = {
    from: `"ChudaMani Dental Clinic" <${process.env.FROM_EMAIL || process.env.SMTP_USER}>`,
    to: toEmail,
    subject: 'Password Reset - ChudaMani Dental Clinic',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px;">
        <h2 style="color: #1a73e8;">ChudaMani Dental Clinic</h2>
        <p>Hello,</p>
        <p>We received a request to reset your account password. Click the button below to choose a new password:</p>
        <p style="text-align: center; margin: 28px 0;">
          <a href="${resetLink}"
             style="background-color: #1a73e8; color: #ffffff; padding: 12px 28px; border-radius: 6px; text-decoration: none; font-weight: bold;">
            Reset Password
          </a>
        </p>
        <p>This link is valid for <strong>1 hour</strong> and can be used only once.</p>
        <p>If you did not request a password reset, you can safely ignore this email.</p>
        <p style="color: #888; font-size: 12px; margin-top: 32px;">If the button does not work, copy this link into your browser:<br>${resetLink}</p>
      </div>
    `
  };

  return getTransporter().sendMail(mailOptions);
}

module.exports = { sendPasswordResetEmail, isMailConfigured };
