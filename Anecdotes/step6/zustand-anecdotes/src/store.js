import { create } from 'zustand'

const useAnecdoteStore = create((set) => ({
  anecdotes: [], // Starts empty! Fetched data will populate this
  filter: '',
  notification: '',

  // Action to initialize the whole array from the server fetch
  setAnecdotes: (anecdotes) => set({ anecdotes }),
  
  voteAnecdote: (id) => set((state) => ({
    anecdotes: state.anecdotes.map(anecdote =>
      anecdote.id === id 
        ? { ...anecdote, votes: anecdote.votes + 1 } 
        : anecdote
    )
  })),

  createAnecdote: (content) => set((state) => ({
    anecdotes: [
      ...state.anecdotes,
      {
        content,
        id: (100000 * Math.random()).toFixed(0),
        votes: 0
      }
    ]
  })),

  setFilter: (filterValue) => set({ filter: filterValue }),
  setNotification: (msg) => set({ notification: msg }),
  clearNotification: () => set({ notification: '' })
}))

export default useAnecdoteStore