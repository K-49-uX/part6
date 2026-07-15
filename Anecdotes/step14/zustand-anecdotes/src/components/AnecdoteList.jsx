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
        <div key={anecdote.id} className="anecdote-item" style={{ marginBottom: 15 }}>
          <div className="anecdote-content">{anecdote.content}</div>
          <div>
            <span>has {anecdote.votes} votes </span>
            <button onClick={() => handleVote(anecdote)} data-testid={`vote-btn-${anecdote.id}`}>vote</button>
            {anecdote.votes === 0 && (
              <button 
                onClick={() => handleDelete(anecdote)} 
                style={{ backgroundColor: '#ef4444', color: 'white', marginLeft: 10 }}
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