

import { Resend } from 'resend';
import dotenv from 'dotenv';
import { verifyEmailTemplate } from '../utils/mail';

dotenv.config();

const resend = new Resend(process.env.RESEND_API_KEY);

export const verifyEmailService = async (
  senderMail: string,
  receiverMail: string,
  name: string,
  otpCode: number,
  cb: Function
) => {
  try {
    const { data, error } = await resend.emails.send({
      from: `Admin | DGConn <${senderMail}>`,
      to: receiverMail,
      subject: "Email Verification",
      html: verifyEmailTemplate(name, otpCode),
      text: `Hello ${name}`,
    });

    if (error) {
      console.error('Resend error:', error);
      cb(error, null);
      return;
    }

    console.log('Email sent successfully via Resend:', data?.id);
    cb(null, data);
  } catch (err) {
    console.error('Unexpected error sending email:', err);
    cb(err, null);
  }
};
