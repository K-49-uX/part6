import { createSlice } from '@reduxjs/toolkit'

const anecdoteSlice = createSlice({
  name: 'anecdotes',
  initialState: [],
  reducers: {
    voteAnecdote(state, action) {
      const id = action.payload
      const anecdoteToVote = state.find(n => n.id === id)
      if (anecdoteToVote) {
        anecdoteToVote.votes += 1
      }
    },
    createAnecdote(state, action) {
      state.push(action.payload)
    },
    setAnecdotes(state, action) {
      return action.payload
    }
  }
})

export const { voteAnecdote, createAnecdote, setAnecdotes } = anecdoteSlice.actions

// Thunk to initialize the anecdote list
export const initializeAnecdotes = () => {
  return async (dispatch) => {
    try {
      const response = await fetch('http://localhost:3001/anecdotes')
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      const anecdotes = await response.json()
      dispatch(setAnecdotes(anecdotes))
    } catch (error) {
      console.error('Failed to initialize anecdotes from backend:', error)
    }
  }
}

// Thunk to handle creating a new anecdote on the backend
export const createNewAnecdote = (content) => {
  return async (dispatch) => {
    const newAnecdoteObject = {
      content,
      votes: 0
    }
    try {
      const response = await fetch('http://localhost:3001/anecdotes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newAnecdoteObject)
      })

      if (!response.ok) {
        throw new Error('Failed to save anecdote to server')
      }

      const savedAnecdote = await response.json()
      dispatch(createAnecdote(savedAnecdote))
    } catch (error) {
      console.error('Failed to create new anecdote:', error)
    }
  }
}

export default anecdoteSlice.reducer