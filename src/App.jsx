import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
 
 
 const [pageIndex , setPageIndex] = useState(0);
  return (
    <>
    <button
  onClick={() => {
    setPageIndex(1);
    setIsRegister(false);   
  }}
>
  Open Login
</button>

<button
  onClick={() => {
    setPageIndex(2);
    setIsRegister(true);
    setIsOpen(false);      
  }}
>
  Open Register
</button>

     {pageIndex === 1 && (
        <div className="overlay">
          <div className="modal">
            <h2>Login</h2>
            <input type="text" placeholder="Username" /><br></br>
            <input type="password" placeholder="Password" />
           
            <div className="actions">
              <button onClick={() => setPageIndex(0)}>Cancel</button>
              <button>Login</button>
            </div>
           
          </div>
        </div>
      )}
      
     
     {pageIndex === 2 && (
      
        <div className="overlay">
          <div className="modal">
            <h2>Register</h2>
            <input type="text" placeholder="Username" /><br></br>
            <input type="password" placeholder="Password" />
            
            <div className="actions">
              <button onClick={() => setPageIndex(0)}>Cancel</button>
              <button>Register</button>
            </div>
            
          </div>
        </div>
      )}
      
      
    </>
  )
}

export default App