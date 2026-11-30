import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

// Escape user input before interpolating it into the notification email HTML
const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { company, name, email, siteUrl, message } = req.body;

    // Validate required fields (website URL is optional on the form)
    if (!company || !name || !email || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const emailHtml = `
      <h2>New Project Inquiry</h2>
      <p><strong>Company:</strong> ${escapeHtml(company)}</p>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Website:</strong> ${siteUrl ? `<a href="${escapeHtml(siteUrl)}">${escapeHtml(siteUrl)}</a>` : 'Not provided'}</p>
      <p><strong>What they're working on:</strong></p>
      <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
      <hr>
      <p><em>Submitted via precisionfrontend.com</em></p>
    `;

    const emailText = `
New Project Inquiry

Company: ${company}
Name: ${name}
Email: ${email}
Website: ${siteUrl || 'Not provided'}

What they're working on:
${message}

---
Submitted via precisionfrontend.com
    `.trim();

    // Send email via Resend
    const { data, error } = await resend.emails.send({
      from: 'Precision Frontend <noreply@precisionfrontend.com>',
      to: ['kyle.langford@gmail.com'],
      replyTo: email,
      subject: `[Project Inquiry] ${company}`,
      html: emailHtml,
      text: emailText,
    });

    if (error) {
      console.error('Resend error:', error);
      return res.status(500).json({ error: 'Failed to send email' });
    }

    return res.status(200).json({ success: true, id: data.id });
  } catch (error) {
    console.error('Handler error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
