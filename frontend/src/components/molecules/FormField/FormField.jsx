import "./FormField.css"

// A label and an input field that belong together.
// How to use it: <FormField label="Email" id="email" type="email" value={email} onChange={setEmail} />
// onChange gets the new text, so you can pass a setter from useState directly
// required makes the browser check that the field is filled in before the form is sent, for example <FormField required ... />
// autoComplete tells the browser what the field is, so it can fill it in, for example autoComplete="email"
function FormField({ label, id, type = "text", value, onChange, required = false, autoComplete }) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        required={required}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}

export default FormField
