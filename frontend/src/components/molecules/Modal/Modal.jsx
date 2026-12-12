import { useEffect, useRef } from "react"
import Button from "../../atoms/Button/Button"
import "./Modal.css"

function Modal({ title, description, confirmText, cancelText, onConfirm, onCancel }) {

  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    const previousFocus = document.activeElement

    dialog.showModal()

    return () => {
      dialog.close()
      previousFocus?.focus()
    }
  }, [])

  return (
    <dialog ref={dialogRef} className="modal" aria-labelledby="modal-title" onCancel={onCancel}>
      <h2 id="modal-title">{title}</h2>
      <p>{description}</p>

      <div className="modal-actions">
        {/* The cancel button is only shown if there is a cancelText, so the modal can also have one button */}
        {cancelText && <Button variant="secondary" onClick={onCancel}>{cancelText}</Button>}
        <Button variant="primary" onClick={onConfirm}>{confirmText}</Button>
      </div>
    </dialog>
  )
}

export default Modal
