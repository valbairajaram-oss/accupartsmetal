import nodemailer from 'nodemailer';
import prisma from './prisma';

interface SendEmailOptions {
  to?: string;
  subject: string;
  html: string;
}

export async function sendSiteEmail({ to, subject, html }: SendEmailOptions): Promise<boolean> {
  try {
    const setting = await prisma.siteSetting.findFirst();
    const smtp = (setting?.smtpConfig as Record<string, any> | null) || null;

    if (!smtp?.host || !smtp?.user || !smtp?.pass) {
      console.warn('[Email] SMTP not configured in SiteSetting. Skipping email send.');
      return false;
    }

    const transporter = nodemailer.createTransport({
      host: smtp.host,
      port: Number(smtp.port) || 587,
      secure: Number(smtp.port) === 465,
      auth: {
        user: smtp.user,
        pass: smtp.pass,
      },
    });

    await transporter.sendMail({
      from: `"${setting?.companyName || 'Accuparts Metal Industries'}" <${smtp.user}>`,
      to: to || smtp.receiverEmail || setting?.email || smtp.user,
      subject,
      html,
    });

    return true;
  } catch (err) {
    console.error('[Email] Failed to send:', err);
    return false;
  }
}
