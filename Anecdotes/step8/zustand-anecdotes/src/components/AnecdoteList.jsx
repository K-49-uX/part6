import React from 'react'
import useAnecdoteStore from '../store'

const AnecdoteList = () => {
  const anecdotes = useAnecdoteStore((state) => state.anecdotes)
  const filter = useAnecdoteStore((state) => state.filter)
  const voteAnecdote = useAnecdoteStore((state) => state.voteAnecdote)
  const setNotification = useAnecdoteStore((state) => state.setNotification)
  const clearNotification = useAnecdoteStore((state) => state.clearNotification)

  const handleVote = (anecdote) => {
    // 1. Create the updated object structure
    const updatedAnecdoteObject = {
      ...anecdote,
      votes: anecdote.votes + 1
    }

    // 2. Task 6.9: Send an HTTP PUT request to save the vote to the backend
    fetch(`http://localhost:3001/anecdotes/${anecdote.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedAnecdoteObject),
    })
      .then((response) => response.json())
      .then((savedAnecdote) => {
        // 3. Update the global Zustand store with the server's response
        voteAnecdote(savedAnecdote)
        
        setNotification(`you voted '${anecdote.content}'`)
        setTimeout(() => {
          clearNotification()
        }, 5000)
      })
      .catch((error) => console.error('Error saving vote:', error))
  }

  const filteredAnecdotes = anecdotes.filter(anecdote =>
    anecdote.content.toLowerCase().includes(filter.toLowerCase())
  )

  const sortedAnecdotes = filteredAnecdotes.toSorted((a, b) => b.votes - a.votes)

  return (
    <div>
      {sortedAnecdotes.map((anecdote) => (
        <div key={anecdote.id} className="anecdote-item">
          <div className="anecdote-content">
            {anecdote.content}
          </div>
          <div className="vote-container">
            <span>has <strong>{anecdote.votes}</strong> votes</span>
            <button onClick={() => handleVote(anecdote)}>vote</button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default AnecdoteList