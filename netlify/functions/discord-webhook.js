/**
 * Middleware Netlify Forms → Discord
 *
 * Netlify envoie ses notifications de formulaire en JSON.
 * Discord attend également du JSON mais dans un format différent (embeds).
 * Cette fonction fait la conversion entre les deux formats.
 *
 * Configuration dans Netlify :
 *   Site configuration → Notifications → éditer la notification désactivée
 *   Changer l'URL de : https://discord.com/api/webhooks/...
 *   Vers             : https://TON-SITE.netlify.app/.netlify/functions/discord-webhook
 *   → Sauvegarder réactive aussi la notification.
 *
 * Variable d'environnement à ajouter dans Netlify :
 *   Site configuration → Environment variables
 *   DISCORD_WEBHOOK_URL = https://discord.com/api/webhooks/TON_ID/TON_TOKEN
 */

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL;
  if (!DISCORD_WEBHOOK_URL) {
    console.error("DISCORD_WEBHOOK_URL not set");
    return { statusCode: 500, body: "Missing configuration" };
  }

  // Netlify envoie du JSON — les champs du formulaire sont dans .data ou .payload.data
  let data = {};
  try {
    const body = JSON.parse(event.body || "{}");
    data = body.payload?.data || body.data || {};
  } catch (err) {
    console.error("Failed to parse body:", err);
    return { statusCode: 400, body: "Invalid body" };
  }

  const discordPayload = {
    username: "Portfolio — Formulaire",
    embeds: [
      {
        title: "📬 Nouveau message de contact",
        color: 0x00e5b8,
        fields: [
          { name: "Nom",     value: data.name    || "—", inline: true  },
          { name: "Email",   value: data.email   || "—", inline: true  },
          { name: "Objet",   value: data.subject || "—", inline: false },
          { name: "Message", value: data.message || "—", inline: false },
        ],
        timestamp: new Date().toISOString(),
        footer: { text: "Portfolio · Netlify Forms" },
      },
    ],
  };

  const response = await fetch(DISCORD_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(discordPayload),
  });

  if (!response.ok) {
    const error = await response.text();
    console.error("Discord error:", response.status, error);
    return { statusCode: 500, body: "Erreur Discord" };
  }

  return { statusCode: 200, body: "OK" };
};
