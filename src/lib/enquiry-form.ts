/** Rules shared by the contact form and the server that emails enquiries. */
export const fieldNames = [
  "name",
  "phone",
  "email",
  "product",
  "message",
] as const;

export type FieldName = (typeof fieldNames)[number];
export type EnquiryValues = Record<FieldName, string>;
export type EnquiryErrors = Partial<EnquiryValues>;

export const maxLength: Record<FieldName, number> = {
  name: 100,
  phone: 20,
  email: 200,
  product: 200,
  message: 3000,
};

export function validateEnquiry(v: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (v.name.length < 2) errors.name = "Enter your name.";
  if (!/^(?:91|0)?[6-9]\d{9}$/.test(v.phone.replace(/\D/g, "")))
    errors.phone = "Enter a 10-digit Indian mobile number.";
  if (v.email && !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(v.email))
    errors.email = "Check the email address, or leave it empty.";
  if (!v.product) errors.product = "Choose a product.";
  if (v.message.length < 5)
    errors.message = "Tell us what you need, such as quantity or size.";
  for (const name of fieldNames)
    if (v[name].length > maxLength[name])
      errors[name] = `Keep this under ${maxLength[name]} characters.`;
  return errors;
}

export const enquiryLines = (v: EnquiryValues) =>
  [
    `Name: ${v.name}`,
    `Phone: ${v.phone}`,
    v.email && `Email: ${v.email}`,
    `Product: ${v.product}`,
    `Message: ${v.message}`,
  ].filter(Boolean);
