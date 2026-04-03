"use server";

import { getSupabaseAdmin } from "@/lib/supabase/server";

export type ContactState = {
  ok: boolean;
  message: string;
};

function sanitize(s: string, max: number) {
  return s.trim().slice(0, max);
}

export async function submitContact(
  _prev: ContactState | undefined,
  formData: FormData,
): Promise<ContactState> {
  const honeypot = formData.get("company_website");
  if (typeof honeypot === "string" && honeypot.length > 0) {
    return { ok: true, message: "Thanks — we will get back to you." };
  }

  const name = sanitize(String(formData.get("name") ?? ""), 120);
  const email = sanitize(String(formData.get("email") ?? ""), 254);
  const phone = sanitize(String(formData.get("phone") ?? ""), 32);
  const message = sanitize(String(formData.get("message") ?? ""), 4000);

  if (!name || !email || !message) {
    return { ok: false, message: "Please fill in name, email, and message." };
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) {
    return { ok: false, message: "Please enter a valid email address." };
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return {
      ok: false,
      message:
        "Form backend is not configured. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (or anon key with RLS insert) in .env.local.",
    };
  }

  const { error } = await supabase.from("contact_submissions").insert({
    name,
    email,
    phone: phone || null,
    message,
    source: "website",
  });

  if (error) {
    return {
      ok: false,
      message: "Could not send right now. Please email us directly or try again later.",
    };
  }

  return { ok: true, message: "Thanks — our team will respond shortly." };
}
