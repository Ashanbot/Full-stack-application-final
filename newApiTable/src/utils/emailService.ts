import emailjs from '@emailjs/browser';

// EmailJS configuration from environment variables
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID_ADMIN = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_ADMIN;
const EMAILJS_TEMPLATE_ID_USER = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_USER;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

// Validate environment variables
if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID_ADMIN || !EMAILJS_TEMPLATE_ID_USER || !EMAILJS_PUBLIC_KEY) {
  console.error('Missing EmailJS environment variables');
}

export const sendFeedbackEmails = async (feedbackData: {
  userName: string;
  userEmail: string;
  content: string;
  subject: string;
  phone: string;
  message: string;
}) => {
  const { userName, userEmail, subject, phone, message } = feedbackData;

  try {
    // Validate required configuration
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID_ADMIN || !EMAILJS_TEMPLATE_ID_USER || !EMAILJS_PUBLIC_KEY) {
      throw new Error('EmailJS configuration is missing');
    }

    // Send admin notification email
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID_ADMIN,
      {
        user_name: userName,
        user_email: userEmail,
        subject: subject,
        message: message,
        site_name: 'full stack app'
      },
      EMAILJS_PUBLIC_KEY
    );

    // Send user confirmation email
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID_USER,
      {
        user_name: userName,
        user_email: userEmail,
        subject: subject,
        message: message,
        site_name: 'full stack app'
      },
      EMAILJS_PUBLIC_KEY
    );

    console.log('✅ Emails sent successfully via EmailJS');
    return { success: true };
  } catch (error) {
    console.error('❌ EmailJS sending failed:', error);
    return { success: false, error: 'Email sending failed' };
  }
};