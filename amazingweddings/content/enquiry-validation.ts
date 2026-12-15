export const celebrationOptions = [
  "Wedding",
  "Engagement",
  "Destination wedding",
  "Baby shower",
  "Birthday",
  "Housewarming",
  "Other celebration",
] as const;
export const enquiryFields = [
  "name",
  "email",
  "phone",
  "event",
  "date",
  "message",
] as const;
export type FieldName = (typeof enquiryFields)[number];
export type EnquiryValues = Record<FieldName, string>;
export type EnquiryErrors = Partial<Record<FieldName, string>>;

export function localToday(now = new Date()): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}
export function earliestEventDate(now = new Date()): string {
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  return localToday(tomorrow);
}
export function validateField(
  field: FieldName,
  input: string,
  today = localToday(),
): string | undefined {
  const value = input.trim();
  switch (field) {
    case "name":
      if (!value) return "Please enter your name.";
      if (value.length > 100)
        return "Please keep your name to 100 characters or fewer.";
      if (!/\p{L}/u.test(value) || !/^[\p{L}\p{M}\s.’'\-]+$/u.test(value))
        return "Please use letters, spaces, apostrophes, full stops or hyphens for your name.";
      return;
    case "email": {
      if (!value) return "Please enter your email address.";
      const parts = value.split("@");
      const local = parts[0] ?? "";
      const domain = parts[1] ?? "";
      const labels = domain.split(".");
      if (
        value.length > 200 ||
        parts.length !== 2 ||
        local.length > 64 ||
        !/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local) ||
        local.startsWith(".") ||
        local.endsWith(".") ||
        local.includes("..") ||
        labels.length < 2 ||
        labels.some(
          (label) => !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label),
        ) ||
        /^\d+$/.test(labels.at(-1) ?? "")
      )
        return "Please enter a valid email address, such as you@example.com.";
      return;
    }
    case "phone": {
      if (!value) return "Please enter your phone number.";
      const digits = value.replace(/\D/g, "");
      if (
        !/^\+?[0-9\s().-]+$/.test(value) ||
        digits.length < 7 ||
        digits.length > 15 ||
        value.length > 30 ||
        /^(\d)\1+$/.test(digits)
      )
        return "Enter 7–15 digits, with an optional country code (for example +91 99626 24246).";
      return;
    }
    case "event":
      if (!celebrationOptions.some((option) => option === value))
        return "Please choose a celebration from the list.";
      return;
    case "date": {
      if (!value) return;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value))
        return "Please choose a valid event date.";
      const parsed = new Date(`${value}T12:00:00`);
      if (Number.isNaN(parsed.getTime()) || localToday(parsed) !== value)
        return "Please choose a valid event date.";
      if (value <= today)
        return "Please choose a date after today, or leave this blank if undecided.";
      return;
    }
    case "message":
      if (!value) return "Please tell us a little about your celebration.";
      if (value.length < 10)
        return "Please add a few more details (at least 10 characters).";
      if (value.length > 3000)
        return "Please keep your message to 3,000 characters or fewer.";
      return;
  }
}
export function validateEnquiry(
  values: EnquiryValues,
  today = localToday(),
): EnquiryErrors {
  const errors: EnquiryErrors = {};
  for (const field of enquiryFields) {
    const error = validateField(field, values[field], today);
    if (error) errors[field] = error;
  }
  return errors;
}
