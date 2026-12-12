import "./Tag.css"

const variants = {
  light: "tag-light", 
  medium: "tag-medium", 
  dark: "tag-dark",
  completed: "tag-completed",
}
const sizes = {
  sm: "tag-sm",
  md: "tag-md",
  lg: "tag-lg",
}

// A small label, for example <Tag variant="dark" size="sm">Current</Tag>
// It is a span and not a button, because it only shows something and cannot be clicked.
// Without a variant and a size, the tag is light and md.
// The shadow is off by default. Turn it on with <Tag shadow>
function Tag({ children, variant = "light", size = "md", shadow = false }) {
  // The CSS classes: "tag" + the look + the size, for example "tag tag-dark tag-sm"
  let className = "tag " + variants[variant] + " " + sizes[size]

  // Add the shadow class only if shadow is on
  if (shadow) {
    className += " tag-shadow"
  }

  return <span className={className}>{children}</span>
}

export default Tag
