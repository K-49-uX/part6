import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { voteForAnecdote } from '../reducers/anecdoteReducer'
import { setNotification } from '../reducers/notificationReducer'

const AnecdoteList = () => {
  const anecdotes = useSelector(state => {
    const filter = state.filter.toLowerCase()
    const filtered = state.anecdotes.filter(anecdote => 
      anecdote.content.toLowerCase().includes(filter)
    )
    return [...filtered].sort((a, b) => b.votes - a.votes)
  })
  
  const dispatch = useDispatch()

  const vote = (anecdote) => {
    console.log('vote', anecdote.id)
    dispatch(voteForAnecdote(anecdote))
    
    // Improved notification method (displays for 5 seconds)
    dispatch(setNotification(`you voted '${anecdote.content}'`, 5))
  }

  return (
    <div>
      {anecdotes.map(anecdote =>
        <div key={anecdote.id} style={{ marginBottom: 10 }}>
          <div>
            {anecdote.content}
          </div>
          <div>
            has {anecdote.votes}
            <button onClick={() => vote(anecdote)} style={{ marginLeft: 5 }}>vote</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default AnecdoteList