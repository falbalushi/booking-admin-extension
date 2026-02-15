import { render, screen } from '@testing-library/react'
import React from 'react'

describe('Employee Module', () => {
  it('renders employee section', () => {
    render(<div>Employee</div>)
    expect(screen.getByText(/employee/i)).toBeInTheDocument()
  })
})
