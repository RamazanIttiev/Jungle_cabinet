import {type SyntheticEvent, useState} from 'react'
import {supabase} from "../lib/supabase.ts";

export const Auth = () => {
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')

  const handleLogin = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault()

     setLoading(true)
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    })

    if (error) {
      alert(error.message)
    } else {
      alert('Check your email for the login link!')
    }

    setLoading(false)
  }

  return (
      <div className="row flex flex-center">
        <div className="col-6 form-widget">
          <h1 className="header">Supabase + React</h1>
          <p className="description">Sign in via magic link with your email below</p>
          <form className="form-widget" onSubmit={handleLogin}>
            <div>
              <input
                  className="inputField"
                  type="email"
                  placeholder="Your email"
                  value={email}
                  required={true}
                  onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <button className={'button block'} disabled={loading}>
                {loading ? <span>Loading</span> : <span>Send magic link</span>}
              </button>
            </div>
          </form>
        </div>
      </div>
  )
}