describe('Form Validation Logic', () => {
  const validateEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  it('accepts valid email', () => {
    expect(validateEmail('test@email.com')).toBe(true)
  })

  it('rejects invalid email', () => {
    expect(validateEmail('invalid')).toBe(false)
  })
})
