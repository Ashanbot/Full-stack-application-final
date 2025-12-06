const { createTransporter } = require('../config/email');

class EmailService {
  constructor() {
    this.transporter = createTransporter();
  }

  // Send registration email with generated password
  async sendRegistrationEmail(user, generatedPassword) {
    try {
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: user.email,
        subject: 'User Registered - Your Login Details',
        html: `
          <h2>Hello ${user.firstName}!</h2>
          <p>Your account has been successfully registered.</p>
          <p><strong>Your Login Details:</strong></p>
          <p>Email: ${user.email}</p>
          <p>Password: <strong>${generatedPassword}</strong></p>
          <br>
          <p><strong>Important:</strong> Please change your password immediately after your first login for security purposes.</p>
          <p>Thank you!</p>
        `
      };

      console.log('📧 Sending registration email to:', user.email);
      const result = await this.transporter.sendMail(mailOptions);
      console.log('✅ Registration email sent successfully');
      return result;
    } catch (error) {
      console.error('❌ Failed to send registration email:', error.message);
      throw error;
    }
  }

  // Send notification email
  async sendNotificationEmail(user, subject, message) {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: subject,
      html: `
        <h2>Hello ${user.firstName}!</h2>
        <p>${message}</p>
      `
    };

    return await this.transporter.sendMail(mailOptions);
  }

  // Send bulk emails to multiple users
  async sendBulkEmail(users, subject, message) {
    const emailPromises = users.map(user => 
      this.sendNotificationEmail(user, subject, message)
    );
    
    return await Promise.allSettled(emailPromises);
  }
}

module.exports = new EmailService();