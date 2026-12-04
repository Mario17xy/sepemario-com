// Vercel Serverless Function — Automatic Language Detection by Visitor Country
// Uses Vercel's free geo header (x-vercel-ip-country) without storing IPs or setting cookies.

const ITALIAN_COUNTRIES = new Set(["IT", "SM", "VA"]);

const SPANISH_COUNTRIES = new Set([
  "ES", // Spain
  "MX", // Mexico
  "AR", // Argentina
  "CO", // Colombia
  "CL", // Chile
  "PE", // Peru
  "VE", // Venezuela
  "EC", // Ecuador
  "GT", // Guatemala
  "CU", // Cuba
  "BO", // Bolivia
  "DO", // Dominican Republic
  "HN", // Honduras
  "PY", // Paraguay
  "SV", // El Salvador
  "NI", // Nicaragua
  "CR", // Costa Rica
  "PA", // Panama
  "UY", // Uruguay
  "PR", // Puerto Rico
  "GQ"  // Equatorial Guinea
]);

const BOT_REGEX = /bot|crawler|spider|slurp|googlebot|bingbot|duckduckbot|yandex|baiduspider|facebookexternalhit|linkedinbot|twitterbot|whatsapp|lighthouse|pagespeed|headlesschrome|ptst|gtmetrix|bingpreview/i;

function pickFromAcceptLanguage(header) {
  const raw = String(header || "").toLowerCase();
  if (!raw) return "en";
  const primary = raw.split(",")[0].trim();
  if (primary.startsWith("it")) return "it";
  if (primary.startsWith("es")) return "es";
  return "en";
}

module.exports = function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, private, max-age=0");
  res.setHeader("Vary", "x-vercel-ip-country, cf-ipcountry, accept-language");

  if (req.method !== "GET" && req.method !== "HEAD") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const ua = String(req.headers["user-agent"] || "");
  if (BOT_REGEX.test(ua)) {
    return res.status(200).json({ lang: "it", source: "canonical-bot" });
  }

  const rawCountry =
    req.headers["x-vercel-ip-country"] ||
    req.headers["cf-ipcountry"] ||
    "";
  const country = String(rawCountry).trim().toUpperCase();
  const acceptLang = req.headers["accept-language"] || "";

  let lang = "en";
  let source = "geo";

  if (country && country !== "XX" && country !== "T1") {
    if (ITALIAN_COUNTRIES.has(country)) {
      lang = "it";
    } else if (SPANISH_COUNTRIES.has(country)) {
      lang = "es";
    } else if (country === "CH" && pickFromAcceptLanguage(acceptLang) === "it") {
      lang = "it";
    } else if (country === "AD" && pickFromAcceptLanguage(acceptLang) === "es") {
      lang = "es";
    } else {
      lang = "en";
    }
  } else {
    lang = pickFromAcceptLanguage(acceptLang);
    source = "accept-language";
  }

  return res.status(200).json({ lang, country: country || null, source });
};
