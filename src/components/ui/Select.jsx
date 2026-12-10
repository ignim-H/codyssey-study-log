import Field, { describedBy } from './Field';

// options: [{ value, label }]
export default function Select({ id, label, error, hint, options, ...rest }) {
  return (
    <Field id={id} label={label} error={error} hint={hint}>
      <select
        id={id}
        className="field__control"
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(id, error, hint)}
        {...rest}
      >
        {options.map(({ value, label: text }) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
    </Field>
  );
}
