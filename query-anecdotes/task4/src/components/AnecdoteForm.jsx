import React from 'react'
import { useCreateAnecdoteMutation } from '../hooks/useAnecdoteQueries'

const AnecdoteForm = () => {
  const createMutation = useCreateAnecdoteMutation()

  const onCreate = (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value
    
    if (content.trim().length < 5) {
      alert('anecdote must be at least 5 characters long')
      return
    }

    event.target.anecdote.value = ''
    createMutation.mutate({ content, votes: 0 })
  }

  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={onCreate}>
        <input name='anecdote' placeholder='Enter an anecdote (min 5 chars)...' />
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm