import React, { useState } from 'react'

const State = () => {
    const [count, setCount] = useState(0)
    
    const Handleclick = () => {
        return setInterval(() => {
           setCount ((p)=>p+1)
        },1600)
    }
    
  return (
      <>
      
        <div>
              <h1>{count}</h1>
        <button onClick={Handleclick}>Count</button>      
        </div>
      
      
      </>
  )
}

export default State