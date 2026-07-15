import React from 'react'
import ReactDOM from 'react-dom/client'
import { createStore } from 'redux'
import counterReducer from './reducer'

const store = createStore(counterReducer)

const App = () => {
  const { good, ok, bad } = store.getState()
  const total = good + ok + bad

  // Compute metrics securely to protect against division by zero errors
  const average = total === 0 ? 0 : (good * 1 + bad * -1) / total
  const positivePercentage = total === 0 ? 0 : (good / total) * 100

  const handleAction = (type) => {
    store.dispatch({ type })
  }

  return (
    <div style={{ fontFamily: 'sans-serif', padding: 20 }}>
      <h2>give feedback</h2>
      <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
        <button onClick={() => handleAction('GOOD')}>good</button>
        <button onClick={() => handleAction('OK')}>ok</button>
        <button onClick={() => handleAction('BAD')}>bad</button>
        <button onClick={() => handleAction('RESET')}>reset stats</button>
      </div>

      <h2>statistics</h2>
      {total === 0 ? (
        <div>No feedback given yet</div>
      ) : (
        <table style={{ width: '100%', maxWidth: '300px', textAlign: 'left', borderCollapse: 'collapse' }}>
          <tbody>
            <tr>
              <th style={{ padding: '4px 0' }}>good</th>
              <td>{good}</td>
            </tr>
            <tr>
              <th style={{ padding: '4px 0' }}>ok</th>
              <td>{ok}</td>
            </tr>
            <tr>
              <th style={{ padding: '4px 0' }}>bad</th>
              <td>{bad}</td>
            </tr>
            <tr style={{ borderTop: '1px solid #ccc' }}>
              <th style={{ padding: '6px 0 4px 0' }}>all</th>
              <td style={{ padding: '6px 0 4px 0' }}>{total}</td>
            </tr>
            <tr>
              <th style={{ padding: '4px 0' }}>average</th>
              <td>{average.toFixed(1)}</td>
            </tr>
            <tr>
              <th style={{ padding: '4px 0' }}>positive</th>
              <td>{positivePercentage.toFixed(1)} %</td>
            </tr>
          </tbody>
        </table>
      )}
    </div>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'))

const renderApp = () => {
  root.render(<App />)
}

renderApp()
store.subscribe(renderApp)