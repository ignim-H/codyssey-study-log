import Field, { describedBy } from './Field';

export default function Input({ id, label, error, hint, ...rest }) {
  return (
    <Field id={id} label={label} error={error} hint={hint}>
      <input
        id={id}
        className="field__control"
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(id, error, hint)}
        {...rest}
      />
    </Field>
  );
}
