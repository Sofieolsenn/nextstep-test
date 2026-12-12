import "./Button.css"

// All the looks a button can have, and the CSS classes they use.
const variants = {
  primary: "button button-primary", 
  secondary: "button button-secondary", 
  light: "button button-light",
}

// Without a variant, the button is primary.
// type is "button" by default, because an HTML button inside a form sends the form by default.
// This way only a button marked with type="submit" sends the form, for example <Button type="submit">Log in</Button>
function Button({ children, variant = "primary", type = "button", onClick }) {
  return (
    <button className={variants[variant]} type={type} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button


// hvad er children, og hvordan fungerer det der variants/variant