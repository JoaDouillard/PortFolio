/**
 * Netlify event-driven function: triggered automatically on each form submission.
 * Forwards the contact form data to a Discord webhook.
 *
 * Setup:
 *   1. Create a webhook in your Discord server:
 *      Server settings → Integrations → Webhooks → New Webhook → Copy URL
 *   2. Add the URL as an environment variable in Netlify:
 *      Site settings → Environment variables → DISCORD_WEBHOOK_URL
 */

exports.handler = async (event) => {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) return { statusCode: 200 };

  let payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch {
    return { statusCode: 200 };
  }

  const data = payload.data || {};

  const body = JSON.stringify({
    embeds: [
      {
        title: '📬 Nouveau message de contact',
        color: 0x00e5b8,
        fields: [
          { name: 'Nom',     value: data.name    || '—', inline: true  },
          { name: 'Email',   value: data.email   || '—', inline: true  },
          { name: 'Objet',   value: data.subject || '—', inline: false },
          { name: 'Message', value: data.message || '—', inline: false },
        ],
        timestamp: new Date().toISOString(),
        footer: { text: 'Portfolio · Netlify Forms' },
      },
    ],
  });

  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
    });
  } catch (err) {
    console.error('Discord webhook error:', err);
  }

  return { statusCode: 200 };
};
