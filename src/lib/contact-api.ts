import emailjs from "@emailjs/browser";

// EmailJS Configuration
// Sign up free at https://www.emailjs.com/
// These are PUBLIC keys - safe to store in code
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "";
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "";
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "";

// Google Sheets Apps Script Web App URL
const GOOGLE_SHEET_URL = import.meta.env.VITE_GOOGLE_SHEET_URL || "";

interface ContactFormData {
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
}

export async function sendEmailNotification(data: ContactFormData) {
  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
    console.warn("EmailJS not configured - skipping email notification");
    return;
  }

  await emailjs.send(
    EMAILJS_SERVICE_ID,
    EMAILJS_TEMPLATE_ID,
    {
      from_name: data.name,
      from_email: data.email,
      company: data.company,
      phone: data.phone,
      message: data.message,
    },
    EMAILJS_PUBLIC_KEY
  );
}

export async function logToGoogleSheet(data: ContactFormData) {
  if (!GOOGLE_SHEET_URL) {
    console.warn("Google Sheet URL not configured - skipping sheet logging");
    return;
  }

  await fetch(GOOGLE_SHEET_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...data,
      timestamp: new Date().toISOString(),
    }),
  });
}

export async function submitContactForm(data: ContactFormData) {
  const results = await Promise.allSettled([
    sendEmailNotification(data),
    logToGoogleSheet(data),
  ]);

  const emailResult = results[0];
  const sheetResult = results[1];

  if (emailResult.status === "rejected" && sheetResult.status === "rejected") {
    throw new Error("Failed to submit form. Please try again.");
  }

  return {
    emailSent: emailResult.status === "fulfilled",
    sheetLogged: sheetResult.status === "fulfilled",
  };
}
