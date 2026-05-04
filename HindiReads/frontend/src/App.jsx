
import { Outlet } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { AuthProvide } from './context/AuthContext'
import { useEffect, useState } from 'react'
import Loading from './components/Loading'
import { ThemeProvider } from './context/ThemeContext'

function App() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); 

    // Cleanup timer
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loading />; 
  }


  return (
    <ThemeProvider>
      <AuthProvide>
        <div className="min-h-screen bg-paper text-ink transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
          <Navbar />
          <main className='min-h-screen max-w-screen-2xl mx-auto px-4 py-6 font-primary'>
            <Outlet />
          </main>
          <Footer />
        </div>
      </AuthProvide>
    </ThemeProvider>
  )
}

export default App
