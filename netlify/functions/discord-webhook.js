/**
 * Middleware Netlify → Discord
 *
 * Netlify envoie ses notifications en application/x-www-form-urlencoded,
 * mais Discord attend du JSON. Cette fonction fait la conversion.
 *
 * Configuration dans Netlify :
 *   Site configuration → Notifications → Outgoing webhook
 *   URL  : https://TON-SITE.netlify.app/.netlify/functions/discord-webhook
 *   Event: New form submission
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

  // Netlify envoie les données en x-www-form-urlencoded
  const params = new URLSearchParams(event.body || "");
  const data = Object.fromEntries(params.entries());

  const message = {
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
    body: JSON.stringify(message),
  });

  if (!response.ok) {
    const error = await response.text();
    console.error("Discord error:", error);
    return { statusCode: 500, body: "Erreur Discord" };
  }

  return { statusCode: 200, body: "OK" };
};
