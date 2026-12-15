import test from "node:test";
import assert from "node:assert/strict";
import {
  validateEnquiry,
  validateField,
  localToday,
  earliestEventDate,
} from "../content/enquiry-validation.ts";

const today = "2026-12-15";
const valid = {
  name: "அருண் Kumar",
  email: "couple+plans@example.co.in",
  phone: "+91 99626 24246",
  event: "Wedding",
  date: "2026-12-20",
  message: "We are planning a wedding in Chennai.",
};
test("valid enquiry accepts multilingual names, international phone formatting and email aliases", () => {
  assert.deepEqual(validateEnquiry(valid, today), {});
  assert.equal(validateField("name", "O’Connor-Smith", today), undefined);
  assert.equal(validateField("name", "李", today), undefined);
  assert.equal(validateField("phone", "+44 (20) 7946-0958", today), undefined);
});
test("blank fields are rejected while an undecided date is optional", () => {
  const errors = validateEnquiry(
    Object.fromEntries(Object.keys(valid).map((key) => [key, "   "])),
    today,
  );
  assert.deepEqual(Object.keys(errors), [
    "name",
    "email",
    "phone",
    "event",
    "message",
  ]);
});
test("malformed email addresses cannot pass", () => {
  for (const email of [
    "a@",
    "a@localhost",
    "a..b@example.com",
    ".a@example.com",
    "a@-example.com",
    "a@exam ple.com",
    "a@@example.com",
    "a@example..com",
  ])
    assert.ok(validateField("email", email, today), email);
});
test("phone validation counts digits instead of formatting characters", () => {
  for (const phone of [
    "-------",
    "123 456",
    "0000000000",
    "1234567890123456",
    "99+62624246",
    "phone number",
  ])
    assert.ok(validateField("phone", phone, today), phone);
});
test("event dates must exist and be strictly after today", () => {
  for (const date of [
    today,
    "2026-12-14",
    "2027-02-30",
    "2027-13-01",
    "not-a-date",
  ])
    assert.ok(validateField("date", date, today), date);
  for (const date of ["", "2026-12-16", "2028-02-29"])
    assert.equal(validateField("date", date, today), undefined);
  assert.equal(localToday(new Date(2026, 11, 15, 23, 59)), today);
});
test("tampered options, whitespace-only messages and oversized content are rejected", () => {
  assert.ok(validateField("event", "Unknown event", today));
  assert.ok(validateField("name", "12345", today));
  assert.ok(validateField("name", "A".repeat(101), today));
  assert.ok(validateField("message", "         x  ", today));
  assert.ok(validateField("message", "A".repeat(3001), today));
});

test("date picker minimum advances to tomorrow across calendar boundaries", () => {
  assert.equal(earliestEventDate(new Date(2026, 11, 31, 23, 59)), "2027-01-01");
  assert.equal(earliestEventDate(new Date(2028, 1, 28)), "2028-02-29");
});
