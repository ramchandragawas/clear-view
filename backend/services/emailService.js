const nodemailer = require('nodemailer');

// Create email transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: process.env.EMAIL_SECURE === 'true',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

// Verify email configuration
transporter.verify((error, success) => {
  if (error) {
    console.error('❌ Email configuration error:', error);
  } else {
    console.log('✅ Email server ready');
  }
});

/**
 * Send appointment confirmation email to customer
 */
const sendAppointmentConfirmation = async (appointment, customer) => {
  const serviceNames = {
    'eye-exam': 'Eye Examination',
    'contact-lens': 'Contact Lens Fitting',
    'frame-selection': 'Frame Selection',
    'lens-replacement': 'Lens Replacement',
    'repair': 'Eyewear Repair',
    'other': 'Other Service'
  };

  const mailOptions = {
    from: `"${process.env.BUSINESS_NAME}" <${process.env.EMAIL_USER}>`,
    to: customer.email,
    subject: 'Appointment Request Received - ClearView Optical',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; }
          .details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .detail-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #e0e0e0; }
          .detail-row:last-child { border-bottom: none; }
          .label { font-weight: bold; color: #667eea; }
          .footer { text-align: center; color: #666; font-size: 14px; margin-top: 20px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>👓 ClearView Optical</h1>
            <p style="margin: 0;">Your Vision, Our Priority</p>
          </div>
          <div class="content">
            <h2 style="color: #1a1a2e;">Appointment Request Received!</h2>
            <p>Dear ${customer.name},</p>
            <p>Thank you for choosing ClearView Optical. We've received your appointment request and will confirm shortly.</p>
            
            <div class="details">
              <div class="detail-row">
                <span class="label">Service:</span>
                <span>${serviceNames[appointment.service] || appointment.service}</span>
              </div>
              <div class="detail-row">
                <span class="label">Preferred Date:</span>
                <span>${new Date(appointment.preferredDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
              <div class="detail-row">
                <span class="label">Phone:</span>
                <span>${customer.phone}</span>
              </div>
              ${appointment.message ? `
              <div class="detail-row">
                <span class="label">Message:</span>
                <span>${appointment.message}</span>
              </div>
              ` : ''}
            </div>

            <p>We'll contact you at <strong>${customer.phone}</strong> or <strong>${customer.email}</strong> to confirm your appointment time.</p>
            
            <div class="footer">
              <p><strong>ClearView Optical</strong><br>
              123 Main Street, Your City, ST 12345<br>
              Phone: +1 (234) 567-890<br>
              Email: info@clearview.com</p>
              <p style="font-size: 12px; color: #999;">This is an automated message. Please do not reply to this email.</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `
  };

  return transporter.sendMail(mailOptions);
};

/**
 * Send appointment notification to business
 */
const sendAppointmentNotification = async (appointment, customer) => {
  const serviceNames = {
    'eye-exam': 'Eye Examination',
    'contact-lens': 'Contact Lens Fitting',
    'frame-selection': 'Frame Selection',
    'lens-replacement': 'Lens Replacement',
    'repair': 'Eyewear Repair',
    'other': 'Other Service'
  };

  const mailOptions = {
    from: `"${process.env.BUSINESS_NAME}" <${process.env.EMAIL_USER}>`,
    to: process.env.BUSINESS_EMAIL,
    subject: `New Appointment Request - ${serviceNames[appointment.service]}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f8f9fa; }
          .header { background: #1a1a2e; color: white; padding: 20px; text-align: center; }
          .content { background: white; padding: 30px; }
          .alert { background: #667eea; color: white; padding: 15px; border-radius: 5px; margin-bottom: 20px; }
          .details { background: #f8f9fa; padding: 20px; border-left: 4px solid #667eea; }
          .detail-row { padding: 8px 0; }
          .label { font-weight: bold; color: #667eea; min-width: 150px; display: inline-block; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>🔔 New Appointment Request</h2>
          </div>
          <div class="content">
            <div class="alert">
              <strong>Action Required:</strong> A new customer has requested an appointment.
            </div>
            
            <div class="details">
              <div class="detail-row">
                <span class="label">Customer Name:</span>
                <span>${customer.name}</span>
              </div>
              <div class="detail-row">
                <span class="label">Email:</span>
                <span>${customer.email}</span>
              </div>
              <div class="detail-row">
                <span class="label">Phone:</span>
                <span>${customer.phone}</span>
              </div>
              <div class="detail-row">
                <span class="label">Service Requested:</span>
                <span>${serviceNames[appointment.service] || appointment.service}</span>
              </div>
              <div class="detail-row">
                <span class="label">Preferred Date:</span>
                <span>${new Date(appointment.preferredDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
              ${appointment.message ? `
              <div class="detail-row">
                <span class="label">Additional Notes:</span>
                <span>${appointment.message}</span>
              </div>
              ` : ''}
              <div class="detail-row">
                <span class="label">Submitted:</span>
                <span>${new Date().toLocaleString()}</span>
              </div>
            </div>

            <p style="margin-top: 20px; padding: 15px; background: #fff3cd; border-left: 4px solid #ffc107;">
              <strong>Next Steps:</strong> Please contact ${customer.name} at ${customer.phone} to confirm the appointment.
            </p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  return transporter.sendMail(mailOptions);
};

/**
 * Send newsletter welcome email with discount code
 */
const sendNewsletterWelcome = async (email, discountCode) => {
  const mailOptions = {
    from: `"${process.env.BUSINESS_NAME}" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: `Welcome to ClearView! Here's Your ${process.env.NEWSLETTER_DISCOUNT_PERCENTAGE}% Discount Code 🎉`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
          .container { max-width: 600px; margin: 0 auto; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 40px 20px; text-align: center; }
          .content { background: #ffffff; padding: 40px 30px; }
          .discount-box { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px; margin: 30px 0; }
          .discount-code { font-size: 32px; font-weight: bold; letter-spacing: 3px; background: white; color: #667eea; padding: 15px 30px; border-radius: 5px; display: inline-block; margin-top: 15px; }
          .benefits { background: #f8f9fa; padding: 25px; border-radius: 8px; margin: 25px 0; }
          .benefit-item { padding: 10px 0; display: flex; align-items: center; }
          .checkmark { color: #4caf50; font-size: 20px; margin-right: 10px; }
          .footer { text-align: center; color: #666; font-size: 14px; padding: 20px; background: #f8f9fa; }
          .cta-button { display: inline-block; background: #667eea; color: white; padding: 15px 40px; text-decoration: none; border-radius: 5px; font-weight: bold; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0; font-size: 36px;">👓 Welcome to ClearView!</h1>
            <p style="margin: 10px 0 0 0; font-size: 18px;">Your Vision, Our Priority</p>
          </div>
          
          <div class="content">
            <h2 style="color: #1a1a2e;">Thank You for Subscribing!</h2>
            <p>We're thrilled to have you join the ClearView family. As a warm welcome, here's your exclusive discount code:</p>
            
            <div class="discount-box">
              <h3 style="margin: 0 0 10px 0;">Your Exclusive Discount</h3>
              <p style="margin: 0; font-size: 18px;">${process.env.NEWSLETTER_DISCOUNT_PERCENTAGE}% OFF Your Next Purchase</p>
              <div class="discount-code">${discountCode}</div>
              <p style="margin-top: 15px; font-size: 14px; opacity: 0.9;">Use this code at checkout</p>
            </div>

            <div class="benefits">
              <h3 style="color: #1a1a2e; margin-top: 0;">As a Newsletter Subscriber, You'll Get:</h3>
              <div class="benefit-item">
                <span class="checkmark">✓</span>
                <span>Exclusive discounts and special offers</span>
              </div>
              <div class="benefit-item">
                <span class="checkmark">✓</span>
                <span>Early access to new frame collections</span>
              </div>
              <div class="benefit-item">
                <span class="checkmark">✓</span>
                <span>Eye care tips and vision health advice</span>
              </div>
              <div class="benefit-item">
                <span class="checkmark">✓</span>
                <span>Seasonal promotions and events</span>
              </div>
              <div class="benefit-item">
                <span class="checkmark">✓</span>
                <span>Birthday month special surprises</span>
              </div>
            </div>

            <div style="text-align: center;">
              <a href="${process.env.FRONTEND_URL}/products" class="cta-button">Shop Now</a>
            </div>

            <p style="margin-top: 30px; color: #666; font-size: 14px;">
              <strong>Note:</strong> This discount code is valid for your next purchase and can be used on all frames, lenses, and accessories.
            </p>
          </div>

          <div class="footer">
            <p><strong>ClearView Optical</strong><br>
            123 Main Street, Your City, ST 12345<br>
            Phone: +1 (234) 567-890 | Email: info@clearview.com</p>
            
            <p style="font-size: 12px; color: #999; margin-top: 15px;">
              You're receiving this email because you subscribed to our newsletter.<br>
              Don't want to hear from us? <a href="${process.env.FRONTEND_URL}/unsubscribe" style="color: #667eea;">Unsubscribe here</a>
            </p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  return transporter.sendMail(mailOptions);
};

module.exports = {
  sendAppointmentConfirmation,
  sendAppointmentNotification,
  sendNewsletterWelcome
};
