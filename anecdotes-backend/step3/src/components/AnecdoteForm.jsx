import React from 'react'
import { useDispatch } from 'react-redux'
import { createAnecdote } from '../reducers/anecdoteReducer'
import { setNotification, clearNotification } from '../reducers/notificationReducer'

const AnecdoteForm = () => {
  const dispatch = useDispatch()

  const addAnecdote = async (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value
    event.target.anecdote.value = ''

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
        throw new Error('Failed to create new anecdote on the server')
      }

      const savedAnecdote = await response.json()
      dispatch(createAnecdote(savedAnecdote))
      
      dispatch(setNotification(`you created '${content}'`))
      setTimeout(() => {
        dispatch(clearNotification())
      }, 5000)
    } catch (error) {
      console.error('Error creating anecdote:', error)
    }
  }

  return (
    <div>
      <h2>create new</h2>
      <form onSubmit={addAnecdote}>
        <div>
          <input name="anecdote" required />
        </div>
        <button type="submit" style={{ marginTop: 5 }}>create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm