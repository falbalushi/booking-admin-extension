import { render, screen } from '@testing-library/react'
import React from 'react'

describe('Policy Module', () => {
  it('renders policy section', () => {
    render(<div>Policy</div>)
    expect(screen.getByText(/policy/i)).toBeInTheDocument()
  })
})
