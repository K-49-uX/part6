import { render, screen, waitFor, fireEvent } from '@testing-library/react'
import { expect, test, describe, beforeEach, vi } from 'vitest'
import React from 'react'
import App from '../App'
import useAnecdoteStore from '../store'

const mockAnecdotes = [
  {
    content: 'React state management can be complex.',
    id: '101',
    votes: 2
  },
  {
    content: 'Zustand makes global state clean and simple.',
    id: '102',
    votes: 45
  },
  {
    content: 'Writing frontend unit tests builds long-term software confidence.',
    id: '103',
    votes: 15
  }
]

describe('Anecdote Application Full Verification Suite', () => {
  beforeEach(() => {
    useAnecdoteStore.setState({ anecdotes: [], filter: '' })

    global.fetch = vi.fn().mockImplementation(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockAnecdotes),
      })
    )
  })

  test('6.12: ensures state initializes with backend values', async () => {
    render(<App />)
    expect(global.fetch).toHaveBeenCalledWith('http://localhost:3001/anecdotes')

    await waitFor(() => {
      expect(screen.getByText('React state management can be complex.')).toBeInTheDocument()
    })

    const state = useAnecdoteStore.getState().anecdotes
    expect(state).toHaveLength(3)
  })

  test('6.13: ensures anecdotes are displayed sorted by votes (highest first)', async () => {
    render(<App />)

    await waitFor(() => {
      expect(screen.getByText('Zustand makes global state clean and simple.')).toBeInTheDocument()
    })

    const items = document.querySelectorAll('.anecdote-content')
    
    expect(items[0].textContent).toBe('Zustand makes global state clean and simple.')
    expect(items[1].textContent).toBe('Writing frontend unit tests builds long-term software confidence.')
    expect(items[2].textContent).toBe('React state management can be complex.')
  })

  test('6.14: ensures that the correct React component gets the correctly filtered list of anecdotes', async () => {
    render(<App />)

    // Wait for the mock application context to mount and load initial elements
    await waitFor(() => {
      expect(screen.getByText('Zustand makes global state clean and simple.')).toBeInTheDocument()
    })

    // Find the filter input element via data-testid
    const filterInput = screen.getByTestId('filter-input')

    // Simulate typing the query 'zustand' into the search input
    fireEvent.change(filterInput, { target: { value: 'zustand' } })

    // Only the element matching the search term should remain visible
    expect(screen.getByText('Zustand makes global state clean and simple.')).toBeInTheDocument()
    
    // The items that do not match the filter query should no longer be present
    expect(screen.queryByText('React state management can be complex.')).not.toBeInTheDocument()
    expect(screen.queryByText('Writing frontend unit tests builds long-term software confidence.')).not.toBeInTheDocument()
  })
})