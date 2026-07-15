import React from 'react'
import useAnecdoteStore from '../store'
import useNotificationStore from '../notificationStore' // Import new store

const AnecdoteForm = () => {
  const createAnecdote = useAnecdoteStore((state) => state.createAnecdote)
  const showNotification = useNotificationStore((state) => state.showNotification)

  const addAnecdote = (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value
    
    if (content.trim()) {
      const newAnecdoteObject = {
        content: content,
        votes: 0
      }

      fetch('http://localhost:3001/anecdotes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newAnecdoteObject),
      })
        .then((response) => response.json())
        .then((savedAnecdote) => {
          createAnecdote(savedAnecdote)
          event.target.anecdote.value = ''
          
          // Trigger the 5-second automatic notification banner
          showNotification(`new anecdote created: '${content}'`)
        })
        .catch((error) => console.error('Error saving anecdote:', error))
    }
  }

  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={addAnecdote}>
        <div>
          <input name="anecdote" type="text" placeholder="Type a brilliant anecdote..." />
        </div>
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm