const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  }
});

const sendDonationConfirmation = async (donation) => {
  await transporter.sendMail({
    from: `"Mangalmurti Seva Samiti" <${process.env.EMAIL_USER}>`,
    to: donation.email,
    subject: 'Thank You for Your Donation 🙏',
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:32px;background:#FFF8EE;border-radius:12px">
        <h2 style="color:#E8681A">🕉️ Mangalmurti Aarogya Va Baheddeshiya Seva Samiti</h2>
        <p>Dear <strong>${donation.donorName}</strong>,</p>
        <p>Thank you for your generous donation. Your contribution makes a real difference.</p>
        <div style="background:white;border-radius:8px;padding:20px;margin:20px 0">
          <p><strong>Amount:</strong> ₹${donation.amount.toLocaleString('en-IN')}</p>
          <p><strong>Cause:</strong> ${donation.cause.replace('_', ' ')}</p>
          <p><strong>Transaction ID:</strong> ${donation.paymentId}</p>
          <p><strong>Date:</strong> ${new Date().toLocaleDateString('en-IN')}</p>
        </div>
        <p style="color:#7A6555;font-size:13px">सेवा परमो धर्मः — Service is the Highest Duty</p>
      </div>
    `
  });
};

const sendContactReply = async (contact) => {
  await transporter.sendMail({
    from: `"Mangalmurti Seva Samiti" <${process.env.EMAIL_USER}>`,
    to: contact.email,
    subject: 'We received your message — Mangalmurti Seva Samiti',
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:32px;background:#FFF8EE;border-radius:12px">
        <h2 style="color:#E8681A">🕉️ Mangalmurti Aarogya Va Baheddeshiya Seva Samiti</h2>
        <p>Dear <strong>${contact.name}</strong>,</p>
        <p>Thank you for reaching out to us. We have received your message and will get back to you within 2 working days.</p>
        <div style="background:white;border-radius:8px;padding:20px;margin:20px 0">
          <p><strong>Your message:</strong></p>
          <p style="color:#4A3728">${contact.message}</p>
        </div>
        <p>For urgent matters, please call us at <strong>+91 93720 90556</strong></p>
        <p style="color:#7A6555;font-size:13px">सेवा परमो धर्मः — Service is the Highest Duty</p>
      </div>
    `
  });
};

const sendBloodConfirmation = async (donor) => {
  await transporter.sendMail({
    from: `"Mangalmurti Seva Samiti" <${process.env.EMAIL_USER}>`,
    to: donor.email,
    subject: '🩸 Blood Donation Registration Confirmed',
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:32px;background:#FFF8F8;border-radius:12px">
        <h2 style="color:#C1121F">🩸 Blood Donation Camp</h2>
        <p>Dear <strong>${donor.name}</strong>,</p>
        <p>You have successfully registered for our blood donation camp. Thank you for this noble gesture!</p>
        <div style="background:white;border-radius:8px;padding:20px;margin:20px 0">
          <p><strong>Name:</strong> ${donor.name}</p>
          <p><strong>Blood Group:</strong> ${donor.bloodGroup}</p>
          <p><strong>Phone:</strong> ${donor.phone}</p>
        </div>
        <p>Our team will contact you with the camp date and venue details shortly.</p>
        <p style="color:#7A6555;font-size:13px">Mangalmurti Aarogya Va Baheddeshiya Seva Samiti</p>
      </div>
    `
  });
};

module.exports = { sendDonationConfirmation, sendContactReply, sendBloodConfirmation };