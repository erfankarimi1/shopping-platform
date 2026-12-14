import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import type { User } from './types'
import { Route, Routes } from 'react-router-dom'
import BecomeSeller from './components/BecomeSeller'
import Home from './components/Home'
import CreateShop from './components/CreateShop'
import { API_URL } from './config'
import { CreateProduct } from './components/CreateProduct'

function App() {
  const[user, setUser] = useState <User | null> (null);
  const [message, setMessage] = useState <string | null> (null);
  // Theme: dark by default. A saved choice in localStorage wins, so it survives a refresh.
  const [theme, setTheme] = useState<"dark" | "light">(
    () => (localStorage.getItem("theme") === "light" ? "light" : "dark")
  );

  // Whenever the theme changes: put it on <html> (the CSS reads data-theme) and save it.
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem("theme", theme)
  }, [theme])

  const handleToggleTheme = () => setTheme(theme === "dark" ? "light" : "dark")


  useEffect(  () => {
    const params = new URLSearchParams(window.location.search)
    const errorValue = params.get("error")

    if(errorValue === "signin_failed"){
      setMessage("Something went wrong. Please try again")
    }
    if(errorValue === "cancelled"){
      setMessage("Sign in was Cancelled")
    }

      async function fetchUser(){
        const response = await fetch(`${API_URL}/auth/me` , {credentials: "include"})

        if(!response.ok){
          return;
        }
      const data = await response.json();
      setUser(data);
        }
    fetchUser().catch((err) => {
      console.error("Could not check sign in ", err)
    })
  }, []
  )
 const handleSignIn = () => {
  window.location.href = `${API_URL}/auth/google?returnTo=${window.location.pathname}`
 }
 const handleSignOut = async () => {
       await fetch(`${API_URL}/auth/logout`,{
        method: "POST",
        credentials: "include",
       })
       setUser(null)
 }
  return (
    <div>
      {/* <Header user= {}/> */}
      <Header user = {user}  onSignIn={handleSignIn} onSignOut={handleSignOut} theme={theme} onToggleTheme={handleToggleTheme}/>
      {/* "banner" is the shared look; the modifier picks red (error) or calm (info). */}
      {message && (
        <p className={message.includes("went wrong") ? "banner banner-error" : "banner banner-info"}>
          {message}
        </p>
      )}

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path="/become-seller" element={<BecomeSeller/>}/>
        <Route path="/CreateShop" element={<CreateShop/>}/>
        <Route path="/CreateProduct" element={<CreateProduct/>}/>
        
      </Routes>
      
    </div>
  )
}

export default App
