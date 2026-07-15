import React from 'react'
import useFeedbackStore from './store'
import Statistics from './components/Statistics'

const Button = ({ handleClick, text }) => (
  <button onClick={handleClick}>{text}</button>
)

const App = () => {
  const incrementGood = useFeedbackStore((state) => state.incrementGood)
  const incrementNeutral = useFeedbackStore((state) => state.incrementNeutral)
  const incrementBad = useFeedbackStore((state) => state.incrementBad)

  return (
    <div>
      <h2>give feedback</h2>
      {/* Added class name here for layout control */}
      <div className="button-container">
        <Button handleClick={incrementGood} text="good" />
        <Button handleClick={incrementNeutral} text="neutral" />
        <Button handleClick={incrementBad} text="bad" />
      </div>
      <Statistics />
    </div>
  )
}

export default App