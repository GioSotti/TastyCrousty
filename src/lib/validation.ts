export interface RuleCheck {
  label: string;
  valid: boolean;
}

// FT-1 : identifiant = lettres + chiffres, 8 à 12 caractères
export function identifiantChecks(value: string): RuleCheck[] {
  return [
    { label: '8 à 12 caractères', valid: value.length >= 8 && value.length <= 12 },
    { label: 'Uniquement des lettres et des chiffres', valid: /^[A-Za-z0-9]*$/.test(value) },
  ];
}

// FT-1 : mot de passe = 12 à 64 caractères, au moins 1 chiffre, 1 majuscule, 1 caractère spécial
export function passwordChecks(value: string): RuleCheck[] {
  return [
    { label: '12 à 64 caractères', valid: value.length >= 12 && value.length <= 64 },
    { label: 'Au moins une majuscule', valid: /[A-Z]/.test(value) },
    { label: 'Au moins un chiffre', valid: /[0-9]/.test(value) },
    { label: 'Au moins un caractère spécial', valid: /[^A-Za-z0-9]/.test(value) },
  ];
}

export function allValid(checks: RuleCheck[]): boolean {
  return checks.every((c) => c.valid);
}
