import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import type { User } from './types'
function App() {
  const[user, setUser] = useState <User | null> (null);
  const [message, setMessage] = useState <string | null> (null);
  return (
    <div>
      {/* <Header user= {}/> */}
      <Header user = {user}  onSignIn={() => setUser({name: "erfan", email:"exmaple@test.com", role: "buyer" ,photo: "https://i.pinimg.com/736x/1f/a7/7f/1fa77f299943becb856e6fb7e73481c6.jpg"}) } />
      {message && <p>{message}</p>}
      <button onClick={() => setMessage("Sign in was Cancelled")}>Message</button>
      <button onClick={()=> setMessage("Something went wrong. Please try again")}>Cancelled</button>
    </div>
  )
}

export default App
