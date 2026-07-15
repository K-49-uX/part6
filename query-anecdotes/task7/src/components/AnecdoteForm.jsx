import React from 'react'
import { useCreateAnecdoteMutation } from '../hooks/useAnecdoteQueries'
import { useNotify } from '../NotificationContext'

const AnecdoteForm = () => {
  const notify = useNotify()

  const createMutation = useCreateAnecdoteMutation({
    onError: (error) => {
      notify(error.message)
    }
  })

  const onCreate = (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value
    event.target.anecdote.value = ''
    
    createMutation.mutate(
      { content, votes: 0 },
      {
        onSuccess: () => {
          notify(`anecdote '${content}' created`)
        }
      }
    )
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