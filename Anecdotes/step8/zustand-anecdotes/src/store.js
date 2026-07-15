import { create } from 'zustand'

const useAnecdoteStore = create((set) => ({
  anecdotes: [],
  filter: '',
  notification: '',

  setAnecdotes: (anecdotes) => set({ anecdotes }),
  
  
  voteAnecdote: (updatedAnecdote) => set((state) => ({
    anecdotes: state.anecdotes.map(anecdote =>
      anecdote.id === updatedAnecdote.id ? updatedAnecdote : anecdote
    )
  })),

  createAnecdote: (newAnecdote) => set((state) => ({
    anecdotes: [...state.anecdotes, newAnecdote]
  })),

  setFilter: (filterValue) => set({ filter: filterValue }),
  setNotification: (msg) => set({ notification: msg }),
  clearNotification: () => set({ notification: '' })
}))

export default useAnecdoteStore