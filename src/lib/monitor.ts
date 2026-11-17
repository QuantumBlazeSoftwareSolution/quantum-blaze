export const sendMonitorAlert = async (
  type: "ERROR" | "ANALYTICS",
  message: string,
  details?: any
) => {
  const tgToken = process.env.MONITOR_BOT_TOKEN;
  const tgChatId = process.env.MONITOR_CHAT_ID;

  if (!tgToken || !tgChatId) {
    console.warn("Monitor Bot credentials not configured in .env");
    return;
  }

  const icon = type === "ERROR" ? "🚨" : "📊";
  const title = type === "ERROR" ? "SYSTEM ERROR DETECTED" : "SYSTEM ANALYTICS";
  const color = type === "ERROR" ? "🔴" : "🔵";

  let formattedDetails = "";
  if (details) {
    try {
      // Extract common fields for cleaner reading at a glance
      const { url, userAgent, screen, digest, name, stack, ...rest } = details;
      const metaLines: string[] = [];
      if (url) metaLines.push(`🔗 *URL:* ${url}`);
      if (userAgent) metaLines.push(`📱 *Device/Browser:* \`${userAgent}\``);
      if (screen) metaLines.push(`📐 *Screen:* \`${screen}\``);
      if (name) metaLines.push(`🏷 *Type:* \`${name}\``);
      if (digest) metaLines.push(`🔑 *Digest:* \`${digest}\``);

      const headerBlock = metaLines.length > 0 ? `\n\n${metaLines.join("\n")}` : "";

      const remainingDetails = { ...rest, ...(stack ? { stack } : {}) };
      const codeBlock =
        Object.keys(remainingDetails).length > 0
          ? `\n\n*Technical Details:*\n\`\`\`json\n${JSON.stringify(remainingDetails, null, 2).slice(0, 2500)}\n\`\`\``
          : "";

      formattedDetails = `${headerBlock}${codeBlock}`;
    } catch (e) {
      formattedDetails = `\n\n*Details:*\n${String(details)}`;
    }
  }

  const messageText = `
${icon} *${title}* ${color}
*Project:* Quantum Blaze

*Message:*
${message}${formattedDetails}

📅 _Time: ${new Date().toLocaleString()}_
  `;

  try {
    await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: tgChatId,
        text: messageText,
        parse_mode: "Markdown",
      }),
    });
  } catch (error) {
    console.error("Failed to send monitor alert:", error);
  }
};
