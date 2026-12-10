import Field, { describedBy } from './Field';

export default function Textarea({ id, label, error, hint, rows = 8, ...rest }) {
  return (
    <Field id={id} label={label} error={error} hint={hint}>
      <textarea
        id={id}
        rows={rows}
        className="field__control"
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(id, error, hint)}
        {...rest}
      />
    </Field>
  );
}
