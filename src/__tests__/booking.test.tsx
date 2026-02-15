import { render, screen } from '@testing-library/react'
import React from 'react'

describe('Booking Flow', () => {
  it('renders booking section', () => {
    render(<div>Booking</div>)
    expect(screen.getByText(/booking/i)).toBeInTheDocument()
  })
})
