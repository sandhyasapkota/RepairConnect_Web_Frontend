type PasswordStrengthProps = {
  password: string;
};

const strengthColors = [
  "bg-[#e4eaf2]",
  "bg-[#e5484d]",
  "bg-[#f5a623]",
  "bg-[#168557]",
  "bg-[#168557]",
] as const;

const strengthMessages = [
  "",
  "Weak password",
  "Fair password",
  "Strong password",
  "Strong password",
] as const;

export function PasswordStrength({ password }: PasswordStrengthProps) {
  const strength =
    password.length === 0
      ? 0
      : [
          password.length >= 8,
          /[a-z]/.test(password) && /[A-Z]/.test(password),
          /\d/.test(password),
          /[^A-Za-z0-9]/.test(password),
        ].filter(Boolean).length;

  return (
    <div className="mt-2 flex flex-col gap-2" aria-live="polite">
      <div
        className="flex gap-1.5"
        role="meter"
        aria-label="Password strength"
        aria-valuemin={0}
        aria-valuemax={4}
        aria-valuenow={strength}
      >
        {[0, 1, 2, 3].map((segment) => (
          <span
            key={segment}
            className={`h-1 flex-1 rounded-[4px] ${
              segment < strength ? strengthColors[strength] : strengthColors[0]
            }`}
          />
        ))}
      </div>
      {strength > 0 && (
        <p className="m-0 text-[11px] text-[#168557]">
          {strengthMessages[strength]}
        </p>
      )}
    </div>
  );
}
