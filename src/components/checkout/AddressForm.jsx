import { useState } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import Field from './Field'
import Button from '../common/Button'
import { deliveryAreas } from '../../data/deliveryAreas'
import { formatSaPhone, isEmail, isPostalCode, isSaPhone } from '../../utils/validation'

const required = (v, msg) => (v.trim() ? null : msg)

function validateDetails(d) {
  const e = {
    firstName: required(d.firstName, 'Enter your first name.'),
    lastName: required(d.lastName, 'Enter your last name.'),
    email: !d.email.trim() ? 'Enter your email address.' : !isEmail(d.email) ? 'That email doesn’t look right (e.g. name@example.co.za).' : null,
    phone: !d.phone.trim() ? 'We need a number for your driver.' : !isSaPhone(d.phone) ? 'Use a South African number, e.g. 082 123 4567.' : null,
    street: required(d.street, 'Enter your street address.'),
    suburb: required(d.suburb, 'Choose your suburb.'),
    postalCode: !isPostalCode(d.postalCode) ? 'Postal codes have 4 digits.' : null,
  }
  return Object.fromEntries(Object.entries(e).filter(([, v]) => v))
}

/** Contact details + delivery address. Validates on submit, then per field. */
export default function AddressForm({ initial, onSubmit, submitLabel = 'Continue to delivery slot', showSave = true }) {
  const [d, setD] = useState(initial)
  const [submitted, setSubmitted] = useState(false)
  // Errors are derived from the values (not stored), so they update as the
  // shopper types, but only appear after the first submit attempt.
  const errors = submitted ? validateDetails(d) : {}

  function set(key, value) {
    // Functional update: always builds on the latest values.
    setD((prev) => {
      const next = { ...prev, [key]: value }
      // Picking a suburb fills in its postal code, like most SA checkouts.
      if (key === 'suburb') {
        const area = deliveryAreas.find((a) => a.suburb === value)
        if (area) next.postalCode = area.code
      }
      return next
    })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    const errs = validateDetails(d)
    if (Object.keys(errs).length) {
      // Move focus to the first field that needs attention (looked up by
      // name: the red error styling hasn't rendered yet at this point).
      const order = ['firstName', 'lastName', 'email', 'phone', 'street', 'suburb', 'postalCode']
      const firstKey = order.find((k) => errs[k])
      e.currentTarget.elements.namedItem(firstKey)?.focus()
      return
    }
    onSubmit(d)
  }

  const bind = (key) => ({ name: key, value: d[key], onChange: (e) => set(key, e.target.value), error: errors[key] })

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-3 text-xs font-bold tracking-wider text-ink-400 uppercase">Contact</legend>
        <Field label="First name" autoComplete="given-name" {...bind('firstName')} />
        <Field label="Last name" autoComplete="family-name" {...bind('lastName')} />
        <Field label="Email" type="email" autoComplete="email" hint="Your receipt goes here." {...bind('email')} />
        <Field
          label="Mobile number"
          type="tel"
          autoComplete="tel"
          placeholder="082 123 4567"
          hint="Your driver will call this number."
          {...bind('phone')}
          onChange={(e) => set('phone', formatSaPhone(e.target.value))}
        />
      </fieldset>

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-3 text-xs font-bold tracking-wider text-ink-400 uppercase">Delivery address</legend>
        <Field label="Street address" autoComplete="address-line1" placeholder="12 Rivonia Road" className="sm:col-span-2" {...bind('street')} />
        <Field label="Complex / unit" optional autoComplete="address-line2" placeholder="Unit 4, The Oaks" className="sm:col-span-2" {...bind('unit')} />
        <Field label="Suburb" as="select" right={<ChevronDown className="h-4 w-4 text-ink-400" />} {...bind('suburb')}>
          <option value="">Choose a suburb</option>
          {deliveryAreas.map((a) => (
            <option key={a.suburb} value={a.suburb}>
              {a.suburb}, {a.city}
            </option>
          ))}
        </Field>
        <Field
          label="Postal code"
          inputMode="numeric"
          maxLength={4}
          autoComplete="postal-code"
          {...bind('postalCode')}
          onChange={(e) => set('postalCode', e.target.value.replace(/\D/g, ''))}
        />
        <Field
          label="Delivery instructions"
          optional
          as="textarea"
          rows={2}
          placeholder="Gate code, where to leave the bags, dogs to watch out for…"
          className="sm:col-span-2"
          maxLength={200}
          {...bind('instructions')}
        />
      </fieldset>

      {showSave && (
        <label className="flex cursor-pointer items-center gap-3 text-sm text-ink-700">
          <input type="checkbox" checked={d.save} onChange={(e) => set('save', e.target.checked)} className="h-4.5 w-4.5 accent-forest-900" />
          Save these details on this device for next time
        </label>
      )}

      <Button type="submit" size="lg" iconRight={ArrowRight} className="w-full sm:w-auto">
        {submitLabel}
      </Button>
    </form>
  )
}
