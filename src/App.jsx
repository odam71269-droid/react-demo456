import { useState } from 'react'

function App() {
  
  const[sanoq,setSanoq] = useState(0)

  return <div>
  <h1>{sanoq}</h1>
  <section className='buttons'>
  <button onClick={() => setSanoq (sanoq + 1)}>+</button>
  <button onClick={() => setSanoq (sanoq - 1)}>-</button>
  </section> 
  <p>This webisite created bu B.SH.Team</p>
  </div>
}

export default App

