import { Routes, Route, Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'
import type { User } from '@supabase/supabase-js'
import './App.css'

import { AuthCallback } from './pages/AuthCallback'
import {Profile} from "./pages/Profile.tsx";
import {Auth} from "./pages/Auth.tsx";

function App() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const init = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession()

      setUser(session?.user ?? null)
      setLoading(false)
    }

    init()

    const { data: listener } = supabase.auth.onAuthStateChange(
        (_event, session) => {
          setUser(session?.user ?? null)
        }
    )

    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])

  if (loading) return <div>Loading...</div>

  return (
      <div className="container" style={{ padding: '50px 0 100px 0' }}>
        <Routes>
          <Route
              path="/"
              element={!user ? <Auth /> : <Navigate to="/profile" />}
          />
          <Route
              path="/profile"
              element={user ? <Profile user={user} /> : <Navigate to="/" />}
          />
          <Route path="/auth/callback" element={<AuthCallback />} />
        </Routes>
      </div>
  )
}

export default App