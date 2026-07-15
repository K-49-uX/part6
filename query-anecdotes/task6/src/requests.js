const baseUrl = 'http://localhost:3001/anecdotes'

export const getAnecdotes = () =>
  fetch(baseUrl).then((res) => {
    if (!res.ok) {
      throw new Error('Network response error')
    }
    return res.json()
  })

export const createAnecdote = (newAnecdote) =>
  fetch(baseUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newAnecdote),
  }).then(async (res) => {
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}))
      throw new Error(errorData.error || 'too short anecdote, must have length 5 or more')
    }
    return res.json()
  })

export const updateAnecdote = (updatedAnecdote) =>
  fetch(`${baseUrl}/${updatedAnecdote.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updatedAnecdote),
  }).then((res) => {
    if (!res.ok) {
      throw new Error('Failed to update anecdote')
    }
    return res.json()
  })