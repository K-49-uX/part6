import { render, screen, waitFor } from '@testing-library/react'
import { expect, test, describe, beforeEach, vi } from 'vitest'
import React from 'react'
import App from '../App'
import useAnecdoteStore from '../store'

const mockAnecdotes = [
  {
    content: 'Testing code initialization with Zustand is fun.',
    id: '101',
    votes: 4
  },
  {
    content: 'Vitest runs extremely fast side-by-side with Vite.',
    id: '102',
    votes: 12
  }
]

describe('Anecdote Application Initialization', () => {
  beforeEach(() => {
    // Reset state before each test run
    useAnecdoteStore.setState({ anecdotes: [], filter: '' })

    // Mock global fetch API
    global.fetch = vi.fn().mockImplementation(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockAnecdotes),
      })
    )
  })

  test('ensures that the state is initialized with the anecdotes that the backend returns', async () => {
    render(<App />)

    expect(global.fetch).toHaveBeenCalledWith('http://localhost:3001/anecdotes')

    await waitFor(() => {
      expect(screen.getByText('Testing code initialization with Zustand is fun.')).toBeInTheDocument()
      expect(screen.getByText('Vitest runs extremely fast side-by-side with Vite.')).toBeInTheDocument()
    })

    const currentStoreState = useAnecdoteStore.getState().anecdotes
    expect(currentStoreState).toHaveLength(2)
    expect(currentStoreState[1].id).toBe('102')
    expect(currentStoreState[1].votes).toBe(12)
  })
})