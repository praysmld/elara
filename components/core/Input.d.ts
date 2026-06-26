/**
 * Input — ELARA's flat editorial form field.
 * Hairline underline only (no box border). Label is always uppercase/stone.
 *
 * @example
 * <Input label="Email address" type="email" placeholder="you@example.com" />
 * <Input label="Full name" error="Required" />
 *
 * @startingPoint section="Forms" subtitle="Flat underline text input with label" viewport="400x80"
 */

export interface InputProps {
  /** Field label — rendered as uppercase stone label above the field */
  label?: string;
  type?: 'text' | 'email' | 'password' | 'search' | 'tel';
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** Inline error message shown below field in red */
  error?: string;
  disabled?: boolean;
  id?: string;
  style?: React.CSSProperties;
  inputStyle?: React.CSSProperties;
}
