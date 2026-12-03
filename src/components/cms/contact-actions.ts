"use server";

import { getSite } from "@/lib/content";
export type ContactValues = {
  name: string;
  email: string;
  company: string;
  message: string;
};

export type ContactState = {
  values: ContactValues;
  errors: Partial<Record<keyof ContactValues, string>>;
  /** Set once the input is valid: a ready-made e-mail the visitor can send. */
  mailto?: string;
};

export async function submitContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const read = (key: string, max: number) =>
    String(formData.get(key) ?? "")
      .trim()
      .slice(0, max);

  const values: ContactValues = {
    name: read("name", 256),
    email: read("email", 256),
    company: read("company", 256),
    message: read("message", 5000),
  };

  const errors: ContactState["errors"] = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.company) errors.company = "Please enter your company name.";
  if (Object.keys(errors).length > 0) return { values, errors };

  // No e-mail service is connected yet, so nothing is sent or stored. Add the
  // provider call here and replace `mailto` with a real success state.
  const query = new URLSearchParams({
    subject: `Website enquiry from ${values.company}`,
    body: `${values.message}\n\n${values.name}\n${values.company}\n${values.email}`,
  })
    .toString()
    .replaceAll("+", "%20");

  return {
    values,
    errors,
    mailto: `mailto:${(await getSite()).email}?${query}`,
  };
}
