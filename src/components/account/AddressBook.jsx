import { useState } from 'react'
import { Home, MapPin, Pencil, Plus, Trash2 } from 'lucide-react'
import AddressForm from '../checkout/AddressForm'
import Button from '../common/Button'
import Modal from '../common/Modal'
import ConfirmDialog from '../common/ConfirmDialog'
import { deliveryAreas } from '../../data/deliveryAreas'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { useToast, useUser } from '../../hooks/useStore'
import { STORAGE_KEYS } from '../../utils/constants'

/**
 * The delivery address checkout pre-fills. It is the same localStorage
 * entry checkout writes, so editing it here changes the next checkout.
 */
export default function AddressBook() {
  const { user, location, setLocation } = useUser()
  const { toast } = useToast()
  const [saved, setSaved] = useLocalStorage(STORAGE_KEYS.checkoutDetails, null)
  const [editing, setEditing] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)

  const blank = {
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phone: user.phone,
    street: '',
    unit: '',
    suburb: location.suburb,
    postalCode: location.code,
    instructions: '',
  }

  function save(d) {
    // eslint-disable-next-line no-unused-vars
    const { save: _ignored, ...rest } = d
    setSaved(rest)
    const area = deliveryAreas.find((a) => a.suburb === d.suburb)
    if (area) setLocation(area)
    setEditing(false)
    toast({ title: saved ? 'Address updated' : 'Address saved', description: 'We’ll use it at checkout.' })
  }

  const area = saved && deliveryAreas.find((a) => a.suburb === saved.suburb)

  return (
    <div className="space-y-4">
      {saved ? (
        <div className="flex flex-wrap items-start gap-4 rounded-[1.75rem] bg-white p-6 shadow-soft">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-lime-200">
            <Home className="h-5 w-5 text-forest-900" />
          </span>
          <div className="min-w-0 flex-1 text-sm leading-relaxed text-ink-600">
            <p className="flex items-center gap-2 font-semibold text-forest-900">
              Home <span className="rounded-full bg-forest-900 px-2 py-0.5 text-[0.65rem] text-lime-300">Default</span>
            </p>
            <p className="mt-1">
              {saved.firstName} {saved.lastName} · {saved.phone}
            </p>
            <p>{[saved.unit, saved.street].filter(Boolean).join(', ')}</p>
            <p>
              {saved.suburb}, {area?.city} {saved.postalCode}
            </p>
            {saved.instructions && <p className="mt-2 rounded-xl bg-cream-100 px-3 py-2 text-xs">“{saved.instructions}”</p>}
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" icon={Pencil} onClick={() => setEditing(true)}>
              Edit
            </Button>
            <button type="button" onClick={() => setConfirmDelete(true)} aria-label="Delete address" className="flex h-9 w-9 items-center justify-center rounded-full text-ink-500 transition hover:bg-tomato-50 hover:text-tomato-500">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-[1.75rem] border-2 border-dashed border-ink-200 p-10 text-center">
          <MapPin className="mx-auto h-8 w-8 text-ink-300" />
          <p className="mt-3 font-semibold text-forest-900">No saved address yet</p>
          <p className="mt-1 text-sm text-ink-500">Add one now and checkout will fill it in for you.</p>
          <Button icon={Plus} className="mt-5" onClick={() => setEditing(true)}>
            Add an address
          </Button>
        </div>
      )}

      <p className="text-xs text-ink-400">We currently deliver to {deliveryAreas.length} suburbs in Gauteng, the Western Cape and KwaZulu-Natal.</p>

      <Modal open={editing} onClose={() => setEditing(false)} title={saved ? 'Edit address' : 'Add an address'} className="sm:max-w-2xl">
        <AddressForm key={String(editing)} initial={{ ...(saved ?? blank), save: true }} onSubmit={save} submitLabel="Save address" showSave={false} />
      </Modal>
      <ConfirmDialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={() => {
          setSaved(null)
          toast({ tone: 'info', title: 'Address removed' })
        }}
        title="Delete this address?"
        description="Checkout will ask for your address next time."
        confirmLabel="Delete address"
      />
    </div>
  )
}
