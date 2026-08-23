export const strengthConfig = {
  weak: { label: "Weak", color: "bg-[#FF3B30]", width: "33%" },
  medium: { label: "Medium", color: "bg-[#FF9500]", width: "66%" },
  strong: { label: "Strong", color: "bg-[#34C759]", width: "100%" },
} as const;

export type PasswordStrength = keyof typeof strengthConfig | null;

export function getPasswordStrength(password: string): PasswordStrength {
  if (!password) return null;

  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;

  if (score <= 2) return "weak";
  if (score <= 4) return "medium";
  return "strong";
}
