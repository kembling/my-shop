import { describe, expect, it } from 'vitest'
import {
  cardBrand, formatCardNumber, formatExpiry, formatSaPhone, isEmail, isPostalCode,
  isSaPhone, isStrongEnough, isValidCardNumber, isValidCvv, isValidExpiry,
} from '../validation'

describe('contact details', () => {
  it('checks emails', () => {
    expect(isEmail('thandi@example.co.za')).toBe(true)
    expect(isEmail('  thandi@example.co.za ')).toBe(true)
    expect(isEmail('thandi@example')).toBe(false)
    expect(isEmail('no at sign.com')).toBe(false)
  })

  it('accepts South African mobile numbers in local and +27 form', () => {
    expect(isSaPhone('073 123 4567')).toBe(true)
    expect(isSaPhone('+27 73 123 4567')).toBe(true)
    expect(isSaPhone('12345')).toBe(false)
  })

  it('formats SA numbers as you type', () => {
    expect(formatSaPhone('0731234567')).toBe('073 123 4567')
  })

  it('needs a 4-digit postal code', () => {
    expect(isPostalCode('2196')).toBe(true)
    expect(isPostalCode('219')).toBe(false)
    expect(isPostalCode('21966')).toBe(false)
  })
})

describe('cards (simulated payments)', () => {
  it('detects the card brand', () => {
    expect(cardBrand('4242')).toBe('Visa')
    expect(cardBrand('5555')).toBe('Mastercard')
    expect(cardBrand('3782')).toBe('Amex')
  })

  it('groups card digits in fours', () => {
    expect(formatCardNumber('4242424242424242')).toBe('4242 4242 4242 4242')
  })

  it('runs the Luhn checksum', () => {
    expect(isValidCardNumber('4242 4242 4242 4242')).toBe(true)
    expect(isValidCardNumber('4242 4242 4242 4241')).toBe(false)
  })

  it('formats and checks expiry dates', () => {
    const now = new Date(2026, 11, 11)
    expect(formatExpiry('1228')).toBe('12/28')
    expect(isValidExpiry('12/26', now)).toBe(true) // valid to the end of this month
    expect(isValidExpiry('11/26', now)).toBe(false)
    expect(isValidExpiry('13/27', now)).toBe(false)
  })

  it('wants 4 CVV digits for Amex, 3 otherwise', () => {
    expect(isValidCvv('123', 'Visa')).toBe(true)
    expect(isValidCvv('1234', 'Amex')).toBe(true)
    expect(isValidCvv('123', 'Amex')).toBe(false)
  })
})

describe('passwords', () => {
  it('needs 8+ characters and 3 of the 4 rules', () => {
    expect(isStrongEnough('Fennel2026')).toBe(true)
    expect(isStrongEnough('fennel')).toBe(false)
    expect(isStrongEnough('abcdefgh')).toBe(false)
  })
})
