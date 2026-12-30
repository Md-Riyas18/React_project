import React, { useState } from 'react'

const Counter = () => {
    const [count, setCount] = useState(0)
    useEffect(() => {
        { console.log("Count value:", count); }
        [count]});

    const handleclick = () => {
        
        setCount((p)=>p+1)

    }
    return (
      
      <>
         <button onClick={handleclick}>Increment</button>
      </>
  )
}
export default Counter