import { create } from 'zustand'

const useAnecdoteStore = create((set) => ({
  anecdotes: [],
  filter: '',

  setAnecdotes: (anecdotes) => set({ anecdotes }),
  
  voteAnecdote: (updatedAnecdote) => set((state) => ({
    anecdotes: state.anecdotes.map(anecdote =>
      anecdote.id === updatedAnecdote.id ? updatedAnecdote : anecdote
    )
  })),

  createAnecdote: (newAnecdote) => set((state) => ({
    anecdotes: [...state.anecdotes, newAnecdote]
  })),

  //  Action to remove the anecdote from local state
  removeAnecdote: (id) => set((state) => ({
    anecdotes: state.anecdotes.filter(anecdote => anecdote.id !== id)
  })),

  setFilter: (filterValue) => set({ filter: filterValue })
}))

export default useAnecdoteStore