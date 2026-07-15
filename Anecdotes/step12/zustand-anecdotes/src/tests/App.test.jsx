import { render, screen, waitFor } from '@testing-library/react'
import { expect, test, describe, beforeEach, vi } from 'vitest'
import React from 'react'
import App from '../App'
import useAnecdoteStore from '../store'

const mockAnecdotes = [
  {
    content: 'Low votes anecdote item',
    id: '101',
    votes: 2
  },
  {
    content: 'High votes anecdote item',
    id: '102',
    votes: 45
  },
  {
    content: 'Medium votes anecdote item',
    id: '103',
    votes: 15
  }
]

describe('Anecdote Application Test Suite', () => {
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
      expect(screen.getByText('Low votes anecdote item')).toBeInTheDocument()
    })

    const state = useAnecdoteStore.getState().anecdotes
    expect(state).toHaveLength(3)
  })

  test('6.13: ensures anecdotes are displayed sorted by votes (highest first)', async () => {
    render(<App />)

    await waitFor(() => {
      expect(screen.getByText('High votes anecdote item')).toBeInTheDocument()
    })

    // Query all rendered items using their shared CSS class identifier
const items = document.querySelectorAll('.anecdote-content')    
    // Assert that the items show up on screen in descending order of votes
    expect(items[0].textContent).toBe('High votes anecdote item')   // 45 votes
    expect(items[1].textContent).toBe('Medium votes anecdote item') // 15 votes
    expect(items[2].textContent).toBe('Low votes anecdote item')    // 2 votes
  })
})