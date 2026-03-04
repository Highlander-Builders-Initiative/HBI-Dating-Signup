import { validateEmail, validatePhone } from '../validation'

describe('validateEmail', () => {
    it('accepts a standard email', () => {
        expect(validateEmail('user@example.com')).toBe(true)
    })

    it('accepts an email with subdomain', () => {
        expect(validateEmail('user@mail.example.com')).toBe(true)
    })

    it('accepts an email with plus addressing', () => {
        expect(validateEmail('user+tag@example.com')).toBe(true)
    })

    it('rejects an email without @', () => {
        expect(validateEmail('userexample.com')).toBe(false)
    })

    it('rejects an email without domain', () => {
        expect(validateEmail('user@')).toBe(false)
    })

    it('rejects an email without local part', () => {
        expect(validateEmail('@example.com')).toBe(false)
    })

    it('rejects an empty string', () => {
        expect(validateEmail('')).toBe(false)
    })

    it('rejects an email with spaces', () => {
        expect(validateEmail('user @example.com')).toBe(false)
    })
})

describe('validatePhone', () => {
    it('accepts 10 digits with no formatting', () => {
        expect(validatePhone('1234567890')).toBe(true)
    })

    it('accepts dashed format 123-456-7890', () => {
        expect(validatePhone('123-456-7890')).toBe(true)
    })

    it('accepts parenthesized area code (123) 456-7890', () => {
        expect(validatePhone('(123) 456-7890')).toBe(true)
    })

    it('accepts international prefix +1234567890', () => {
        expect(validatePhone('+1234567890')).toBe(true)
    })

    it('rejects a phone number that is too short', () => {
        expect(validatePhone('12345')).toBe(false)
    })

    it('rejects letters', () => {
        expect(validatePhone('abc-def-ghij')).toBe(false)
    })

    it('rejects an empty string', () => {
        expect(validatePhone('')).toBe(false)
    })
})
