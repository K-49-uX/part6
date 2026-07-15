import React from 'react'
import { useCreateAnecdoteMutation } from '../hooks/useAnecdoteQueries'
import { useNotificationDispatch } from '../NotificationContext'

const AnecdoteForm = () => {
  const dispatch = useNotificationDispatch()

  const createMutation = useCreateAnecdoteMutation({
    onSuccess: () => {
      // Clear or success state can be handled here if needed
    },
    onError: (error) => {
      dispatch({ type: 'SET_NOTIFICATION', payload: error.message })
      setTimeout(() => {
        dispatch({ type: 'CLEAR_NOTIFICATION' })
      }, 5000)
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
          dispatch({ type: 'SET_NOTIFICATION', payload: `anecdote '${content}' created` })
          setTimeout(() => {
            dispatch({ type: 'CLEAR_NOTIFICATION' })
          }, 5000)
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