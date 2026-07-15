import React from 'react'
import useAnecdoteStore from '../store'
import useNotificationStore from '../notificationStore'

const AnecdoteList = () => {
  const anecdotes = useAnecdoteStore((state) => state.anecdotes)
  const filter = useAnecdoteStore((state) => state.filter)
  const voteAnecdote = useAnecdoteStore((state) => state.voteAnecdote)
  const removeAnecdote = useAnecdoteStore((state) => state.removeAnecdote)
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
        showNotification(`you voted '${anecdote.content}'`)
      })
      .catch((error) => console.error('Error saving vote:', error))
  }

  // Task 6.11: Handle deleting an anecdote with 0 votes from backend and store
  const handleDelete = (anecdote) => {
    if (window.confirm(`Delete '${anecdote.content}'?`)) {
      fetch(`http://localhost:3001/anecdotes/${anecdote.id}`, {
        method: 'DELETE',
      })
        .then(() => {
          removeAnecdote(anecdote.id)
          showNotification(`deleted '${anecdote.content}'`)
        })
        .catch((error) => console.error('Error deleting anecdote:', error))
    }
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
            
            {/* Task 6.11: Only show the delete option if the anecdote has 0 votes ("no audio") */}
            {anecdote.votes === 0 && (
              <button 
                onClick={() => handleDelete(anecdote)}
                style={{ backgroundColor: '#ef4444', marginLeft: 'auto' }}
              >
                delete
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default AnecdoteList