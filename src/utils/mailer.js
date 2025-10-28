import nodemailer from 'nodemailer';

export const mailer = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
});

export const sendResetEmail = async ({ to, token, uid }) => {
  const link = `${process.env.BASE_URL}/api/sessions/reset/validate?token=${encodeURIComponent(token)}&uid=${encodeURIComponent(uid)}`;
  const html = `
  <div style="font-family:Arial;max-width:600px">
    <h2>Restablecer contraseña</h2>
    <p>Haz clic para continuar. El enlace expira en 1 hora.</p>
    <p><a href="${link}" style="background:#5b8def;color:#fff;padding:12px 18px;border-radius:8px;text-decoration:none">Restablecer contraseña</a></p>
  </div>`;
  await mailer.sendMail({ from: process.env.MAIL_FROM, to, subject: 'BE3D - Restablecer contraseña', html });
};
