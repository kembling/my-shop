import Modal from './Modal'
import Button from './Button'

// "Are you sure?" for destructive actions such as emptying the trolley.
export default function ConfirmDialog({ open, onClose, onConfirm, title, description, confirmLabel = 'Yes, continue', cancelLabel = 'Cancel' }) {
  return (
    <Modal open={open} onClose={onClose} title={title} description={description}>
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button variant="ghost" onClick={onClose}>
          {cancelLabel}
        </Button>
        <Button
          variant="danger"
          onClick={() => {
            onConfirm()
            onClose()
          }}
        >
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  )
}
