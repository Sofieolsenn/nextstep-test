import { Check } from "lucide-react"
import Tag from "../../atoms/Tag/Tag"

// How each status looks: which Tag variant it uses, the text, and if it has a check mark.
// The keys are the statuses from the backend (see get_roadmap in app.py)
const statuses = {
  completed: { variant: "completed", text: "Completed", check: true },
  current: { variant: "dark", text: "Current", check: false },
  up_next: { variant: "medium", text: "Up next", check: false },
  available: { variant: "light", text: "Available", check: false },
}

// The tag that shows the status of a step, for example:
// <StatusTag status={step.status} />
function StatusTag({ status }) {
  // The look of this status, for example { variant: "dark", text: "Current", check: false }
  const look = statuses[status]

  return (
    <Tag variant={look.variant} size="sm">
      {look.check && <Check />}
      {look.text}
    </Tag>
  )
}

export default StatusTag
