import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('App Component', () => {
  it('renders the app title', () => {
    render(<App />)
    expect(screen.getByText('Personal Project Showcase App')).toBeInTheDocument()
  })

  it('displays initial projects', () => {
    render(<App />)
    expect(screen.getByText('Portfolio Website')).toBeInTheDocument()
    expect(screen.getByText('E-commerce App')).toBeInTheDocument()
    expect(screen.getByText('Weather Dashboard')).toBeInTheDocument()
  })

  it('adds a new project', () => {
    render(<App />)
    
    const titleInput = screen.getByLabelText('Title')
    const descInput = screen.getByLabelText('Description')
    const addButton = screen.getByText('Add')

    fireEvent.change(titleInput, { target: { value: 'New Project' } })
    fireEvent.change(descInput, { target: { value: 'Test description' } })
    fireEvent.click(addButton)

    expect(screen.getByText('New Project')).toBeInTheDocument()
  })

  it('filters projects by search query', () => {
    render(<App />)
    
    const searchInput = screen.getByPlaceholderText('Search Projects')
    fireEvent.change(searchInput, { target: { value: 'Portfolio' } })

    expect(screen.getByText('Portfolio Website')).toBeInTheDocument()
    expect(screen.queryByText('E-commerce App')).not.toBeInTheDocument()
  })

  it('shows message when no projects match search', () => {
    render(<App />)
    
    const searchInput = screen.getByPlaceholderText('Search Projects')
    fireEvent.change(searchInput, { target: { value: 'xyz123' } })

    expect(screen.getByText('No projects found.')).toBeInTheDocument()
  })
})