export const isEmail = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export const isPhone = (value) =>
  /^\+?[0-9 ().-]{8,20}$/.test(value.trim());

export const PASSWORD_RULES = [
  {
    id: "length",
    label: "8 caractères minimum",
    test: (v) => v.length >= 8,
  },
  {
    id: "upper",
    label: "Une lettre majuscule",
    test: (v) => /[A-ZÀ-Ý]/.test(v),
  },
  {
    id: "digit",
    label: "Un chiffre",
    test: (v) => /\d/.test(v),
  },
];

export const isPasswordValid = (value) =>
  PASSWORD_RULES.every((rule) => rule.test(value));

export const required = (value) => value.trim().length > 0;
