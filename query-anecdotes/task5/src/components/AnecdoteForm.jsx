import React from 'react'
import { useCreateAnecdoteMutation } from '../hooks/useAnecdoteQueries'
import { useNotificationDispatch } from '../NotificationContext'

const AnecdoteForm = () => {
  const createMutation = useCreateAnecdoteMutation()
  const dispatch = useNotificationDispatch()

  const onCreate = (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value
    
    if (content.trim().length < 5) {
      dispatch({ type: 'SET_NOTIFICATION', payload: 'too short anecdote, must have length 5 or more' })
      setTimeout(() => {
        dispatch({ type: 'CLEAR_NOTIFICATION' })
      }, 5000)
      return
    }

    event.target.anecdote.value = ''
    createMutation.mutate({ content, votes: 0 })
    
    dispatch({ type: 'SET_NOTIFICATION', payload: `anecdote '${content}' created` })
    setTimeout(() => {
      dispatch({ type: 'CLEAR_NOTIFICATION' })
    }, 5000)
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