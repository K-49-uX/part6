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

// Asynchronous action creator (thunk) to initialize the store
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

export default anecdoteSlice.reducer