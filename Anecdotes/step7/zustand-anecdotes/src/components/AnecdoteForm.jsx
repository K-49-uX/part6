import React from 'react'
import useAnecdoteStore from '../store'

const AnecdoteForm = () => {
  const createAnecdote = useAnecdoteStore((state) => state.createAnecdote)
  const setNotification = useAnecdoteStore((state) => state.setNotification)
  const clearNotification = useAnecdoteStore((state) => state.clearNotification)

  const addAnecdote = (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value
    
    if (content.trim()) {
      // The object structure we want to send to json-server
      const newAnecdoteObject = {
        content: content,
        votes: 0
      }

      // Task 6.8: Save to backend using the Fetch API
      fetch('http://localhost:3001/anecdotes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newAnecdoteObject),
      })
        .then((response) => response.json())
        .then((savedAnecdote) => {
          // Add the server-confirmed item (with its real id) to our Zustand store
          createAnecdote(savedAnecdote)
          
          event.target.anecdote.value = ''
          setNotification(`new anecdote created: '${content}'`)
          setTimeout(() => {
            clearNotification()
          }, 5000)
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