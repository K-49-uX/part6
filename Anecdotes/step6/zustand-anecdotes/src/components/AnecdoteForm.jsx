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
      createAnecdote(content)
      event.target.anecdote.value = ''
      setNotification(`new anecdote created: '${content}'`)
      setTimeout(() => {
        clearNotification()
      }, 5000)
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