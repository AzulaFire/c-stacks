import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    const { name, email, message } = await req.json();

    await resend.emails.send({
      from: 'Contact Form <onboarding@resend.dev>',
      to: ['centerupt@gmail.com'],
      subject: `New Contact Message from ${name}`,
      replyTo: email,
      html: `
        <strong>Name:</strong> ${name}<br />
        <strong>Email:</strong> ${email}<br /><br />
        <strong>Message:</strong><br />
        ${message.replace(/\n/g, '<br />')}
      `,
    });

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Email failed' }), {
      status: 500,
    });
  }
}
