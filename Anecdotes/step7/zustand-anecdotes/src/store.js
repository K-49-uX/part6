import { create } from 'zustand'

const useAnecdoteStore = create((set) => ({
  anecdotes: [],
  filter: '',
  notification: '',

  setAnecdotes: (anecdotes) => set({ anecdotes }),
  
  voteAnecdote: (id) => set((state) => ({
    anecdotes: state.anecdotes.map(anecdote =>
      anecdote.id === id 
        ? { ...anecdote, votes: anecdote.votes + 1 } 
        : anecdote
    )
  })),

  // Task 6.8: Accepts the fully constructed anecdote object from the backend
  createAnecdote: (newAnecdote) => set((state) => ({
    anecdotes: [
      ...state.anecdotes,
      newAnecdote
    ]
  })),

  setFilter: (filterValue) => set({ filter: filterValue }),
  setNotification: (msg) => set({ notification: msg }),
  clearNotification: () => set({ notification: '' })
}))

export default useAnecdoteStore