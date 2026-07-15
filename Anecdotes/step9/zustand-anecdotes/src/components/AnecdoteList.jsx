import React from 'react'
import useAnecdoteStore from '../store'
import useNotificationStore from '../notificationStore' // Import new store

const AnecdoteList = () => {
  const anecdotes = useAnecdoteStore((state) => state.anecdotes)
  const filter = useAnecdoteStore((state) => state.filter)
  const voteAnecdote = useAnecdoteStore((state) => state.voteAnecdote)
  
  // Connect to the notification action
  const showNotification = useNotificationStore((state) => state.showNotification)

  const handleVote = (anecdote) => {
    const updatedAnecdoteObject = {
      ...anecdote,
      votes: anecdote.votes + 1
    }

    fetch(`http://localhost:3001/anecdotes/${anecdote.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedAnecdoteObject),
    })
      .then((response) => response.json())
      .then((savedAnecdote) => {
        voteAnecdote(savedAnecdote)
        
        // Trigger the 5-second automatic notification banner
        showNotification(`you voted '${anecdote.content}'`)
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