import React from 'react'
import Score from './Score'

function App() {
  return (
    <div className='grid grid-cols-3'>
      <Score team="Team A" loction="BIT"/>
      <Score team="Team B" loction="BDC"/>
      <Score team="Team C" loction="BPC"/>
    </div>
  )
}

export default App