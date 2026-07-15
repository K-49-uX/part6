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

    // Mock global fetch to handle both GET initialization and PUT voting requests
    global.fetch = vi.fn().mockImplementation((url, options) => {
      if (options && options.method === 'PUT') {
        const bodyData = JSON.parse(options.body)
        return Promise.resolve({
          json: () => Promise.resolve(bodyData),
        })
      }
      
      // Default fallback handles GET requests
      return Promise.resolve({
        json: () => Promise.resolve(mockAnecdotes),
      })
    })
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

    await waitFor(() => {
      expect(screen.getByText('Zustand makes global state clean and simple.')).toBeInTheDocument()
    })

    const filterInput = screen.getByTestId('filter-input')
    fireEvent.change(filterInput, { target: { value: 'zustand' } })

    expect(screen.getByText('Zustand makes global state clean and simple.')).toBeInTheDocument()
    expect(screen.queryByText('React state management can be complex.')).not.toBeInTheDocument()
    expect(screen.queryByText('Writing frontend unit tests builds long-term software confidence.')).not.toBeInTheDocument()
  })

  test('6.15: verify that voting increases the number of votes for an anecdote', async () => {
    render(<App />)

    // Wait for data tracking elements to render cleanly
    await waitFor(() => {
      expect(screen.getByText('React state management can be complex.')).toBeInTheDocument()
    })

    // Assert that the baseline text initially shows 2 votes
    expect(screen.getByText('has 2 votes')).toBeInTheDocument()

    // Find the vote button belonging explicitly to anecdote '101'
    const voteButton = screen.getByTestId('vote-btn-101')
    
    // Fire user action event to upvote
    fireEvent.click(voteButton)

    // Verify PUT request endpoint parameters
    expect(global.fetch).toHaveBeenCalledWith(
      'http://localhost:3001/anecdotes/101',
      expect.objectContaining({ method: 'PUT' })
    )

    // Wait for local state store and components to safely refresh view bindings to 3 votes
    await waitFor(() => {
      expect(screen.getByText('has 3 votes')).toBeInTheDocument()
    })

    // Confirm that the text showing 2 votes is gone
    expect(screen.queryByText('has 2 votes')).not.toBeInTheDocument()
  })
})