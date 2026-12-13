import { STORE_PHONE_DIGITS } from "@/app/lib/store-contact";

/**
 * Sends every new order to the store owner's WhatsApp (+92 339 4015589).
 *
 * Configure ONE of the providers below in the environment. They are tried in
 * this order and the first one that succeeds wins:
 *
 *   1. Meta WhatsApp Cloud API
 *        WHATSAPP_CLOUD_TOKEN        permanent system-user token
 *        WHATSAPP_PHONE_NUMBER_ID    the business number id (not the phone number)
 *
 *   2. UltraMsg (easy WhatsApp gateway, paid tiers)
 *        ULTRAMSG_INSTANCE_ID        e.g. "instance12345"
 *        ULTRAMSG_TOKEN
 *
 *   3. CallMeBot (free, personal use — recommended for a single owner number)
 *        CALLMEBOT_API_KEY           ask the CallMeBot bot for your key
 *      One-time setup: from the owner's WhatsApp send
 *      "I allow callmebot to send me messages" to +34 644 51 95 23, then save the
 *      api key it replies with as CALLMEBOT_API_KEY.
 *
 *   4. Twilio WhatsApp
 *        TWILIO_ACCOUNT_SID / TWILIO_AUTH_TOKEN / TWILIO_WHATSAPP_FROM
 *
 *   5. Any custom bridge / automation
 *        ORDER_WHATSAPP_WEBHOOK_URL  receives POST JSON { to, message }
 *        ORDER_WHATSAPP_WEBHOOK_TOKEN  optional bearer token
 *
 * Meta's Cloud API only allows free-form text inside a 24-hour customer service
 * window. For guaranteed business-initiated alerts register an approved
 * template and set WHATSAPP_TEMPLATE_NAME / WHATSAPP_TEMPLATE_LANG.
 */

export type WhatsAppOrderItem = {
  name: string;
  quantity: number;
  price: number;
  variant?: string;
};

export type WhatsAppOrderPayload = {
  orderCode: string;
  customerName: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  country: string;
  paymentMethod: "cod" | "bank_transfer";
  paymentProof?: string | null;
  totalAmount: number;
  items: WhatsAppOrderItem[];
  discountCode?: string | null;
  discountAmount?: number;
};

export type WhatsAppSendResult = {
  ok: boolean;
  provider?: string;
  error?: string;
};

const DELIVERY_TIMEOUT_MS = 12_000;

function money(value: number): string {
  return `PKR ${Math.round(value).toLocaleString("en-PK")}`;
}

/** Human-friendly order summary used for every provider. */
export function formatOrderMessage(order: WhatsAppOrderPayload): string {
  const lines: string[] = [];

  lines.push("🧾 *NEW BELLARO ORDER*");
  lines.push(`Tracking: *${order.orderCode}*`);
  lines.push("");

  lines.push(`👤 ${order.customerName}`);
  lines.push(`📞 ${order.phone}`);
  if (order.email) lines.push(`✉️ ${order.email}`);
  lines.push(`📍 ${order.address}, ${order.city}, ${order.country}`);
  lines.push("");

  lines.push("*Items*");
  for (const item of order.items) {
    const variant = item.variant ? ` (${item.variant})` : "";
    lines.push(
      `• ${item.name}${variant} × ${item.quantity} — ${money(
        item.price * item.quantity
      )}`
    );
  }
  lines.push("");

  if (order.discountCode) {
    lines.push(
      `🏷️ Discount ${order.discountCode}: -${money(order.discountAmount || 0)}`
    );
  }

  lines.push(`💰 *Total: ${money(order.totalAmount)}*`);
  lines.push(
    `💳 Payment: ${
      order.paymentMethod === "cod"
        ? "Cash on Delivery (Karachi)"
        : order.paymentProof
        ? "Bank transfer — receipt uploaded"
        : "Bank transfer — receipt pending"
    }`
  );
  lines.push("");
  lines.push("Open admin: https://www.bellaro.pk/admin/manageOrders");

  return lines.join("\n");
}

function withTimeout(): AbortSignal {
  return AbortSignal.timeout(DELIVERY_TIMEOUT_MS);
}

async function sendViaCloudApi(text: string): Promise<void> {
  const token = process.env.WHATSAPP_CLOUD_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneNumberId) {
    throw new Error("Meta Cloud API is not configured");
  }

  const templateName = process.env.WHATSAPP_TEMPLATE_NAME;
  const body = templateName
    ? {
        messaging_product: "whatsapp",
        to: STORE_PHONE_DIGITS,
        type: "template",
        template: {
          name: templateName,
          language: { code: process.env.WHATSAPP_TEMPLATE_LANG || "en" },
          components: [
            { type: "body", parameters: [{ type: "text", text }] },
          ],
        },
      }
    : {
        messaging_product: "whatsapp",
        to: STORE_PHONE_DIGITS,
        type: "text",
        text: { preview_url: false, body: text },
      };

  const response = await fetch(
    `https://graph.facebook.com/v21.0/${phoneNumberId}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      signal: withTimeout(),
    }
  );

  if (!response.ok) {
    throw new Error(`Meta Cloud API responded ${response.status}`);
  }
}

async function sendViaUltraMsg(text: string): Promise<void> {
  const instance = process.env.ULTRAMSG_INSTANCE_ID;
  const token = process.env.ULTRAMSG_TOKEN;
  if (!instance || !token) {
    throw new Error("UltraMsg is not configured");
  }

  const response = await fetch(
    `https://api.ultramsg.com/${instance}/messages/chat`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        token,
        to: `+${STORE_PHONE_DIGITS}`,
        body: text,
      }).toString(),
      signal: withTimeout(),
    }
  );

  if (!response.ok) {
    throw new Error(`UltraMsg responded ${response.status}`);
  }
}

async function sendViaCallMeBot(text: string): Promise<void> {
  const apiKey = process.env.CALLMEBOT_API_KEY;
  if (!apiKey) {
    throw new Error("CallMeBot is not configured");
  }

  const url = new URL("https://api.callmebot.com/whatsapp.php");
  url.searchParams.set("phone", `+${STORE_PHONE_DIGITS}`);
  url.searchParams.set("text", text);
  url.searchParams.set("apikey", apiKey);

  const response = await fetch(url, { signal: withTimeout() });
  if (!response.ok) {
    throw new Error(`CallMeBot responded ${response.status}`);
  }
}

async function sendViaTwilio(text: string): Promise<void> {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_WHATSAPP_FROM;
  if (!sid || !token || !from) {
    throw new Error("Twilio is not configured");
  }

  const auth = Buffer.from(`${sid}:${token}`).toString("base64");
  const response = await fetch(
    `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`,
    {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        From: from.startsWith("whatsapp:") ? from : `whatsapp:${from}`,
        To: `whatsapp:+${STORE_PHONE_DIGITS}`,
        Body: text,
      }).toString(),
      signal: withTimeout(),
    }
  );

  if (!response.ok) {
    throw new Error(`Twilio responded ${response.status}`);
  }
}

async function sendViaWebhook(text: string): Promise<void> {
  const webhook = process.env.ORDER_WHATSAPP_WEBHOOK_URL;
  if (!webhook) {
    throw new Error("Order WhatsApp webhook is not configured");
  }

  const response = await fetch(webhook, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.ORDER_WHATSAPP_WEBHOOK_TOKEN
        ? {
            Authorization: `Bearer ${process.env.ORDER_WHATSAPP_WEBHOOK_TOKEN}`,
          }
        : {}),
    },
    body: JSON.stringify({ to: `+${STORE_PHONE_DIGITS}`, message: text }),
    signal: withTimeout(),
  });

  if (!response.ok) {
    throw new Error(`Webhook responded ${response.status}`);
  }
}

/**
 * Delivers one order to the owner's WhatsApp. Never throws — the checkout flow
 * must not fail because a messaging provider is down or not configured.
 */
export async function sendOrderToWhatsApp(
  order: WhatsAppOrderPayload
): Promise<WhatsAppSendResult> {
  const text = formatOrderMessage(order);

  const providers: Array<{ name: string; send: (text: string) => Promise<void> }> = [
    { name: "meta-cloud-api", send: sendViaCloudApi },
    { name: "ultramsg", send: sendViaUltraMsg },
    { name: "callmebot", send: sendViaCallMeBot },
    { name: "twilio", send: sendViaTwilio },
    { name: "webhook", send: sendViaWebhook },
  ];

  let lastError = "No WhatsApp provider configured";

  for (const provider of providers) {
    try {
      await provider.send(text);
      return { ok: true, provider: provider.name };
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
      // A provider that simply is not configured is skipped silently.
      if (!/not configured/i.test(lastError)) {
        console.error(
          `WhatsApp order alert via ${provider.name} failed:`,
          lastError
        );
      }
    }
  }

  console.warn(
    "WhatsApp order alert not delivered — configure a provider to receive orders on WhatsApp:",
    lastError
  );
  return { ok: false, error: lastError };
}
