'use client'
import { useState, useEffect } from 'react'
import { joinWaitlist } from './actions'
import './styles.css'
import dynamic from "next/dynamic"

// fix double render issue with ssr and client because of math for hearts
const FallingHearts = dynamic(
  () => import("./components/FallingHearts"),
  { ssr: false }
)

export default function Home() {
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    const result = await joinWaitlist(email, phone || undefined)

    if (result.success) {
      setStatus('success')
      setMessage("You're on the list.")
    } else {
      setStatus('error')
      setMessage(result.error || 'Something went wrong.')
    }
  }

  return (
    <>
      <main className="page-root">
        <FallingHearts />

        <div className="card">
          <span className="eyebrow">- Early Access -</span>

          <h1 className="heading">
            HBI <em>Dating</em>
          </h1>

          <div className="divider" />

          <p className="body-copy">
            Dating should feel natural, not like a job application.
            We&apos;re building something different, a space where real
            connection comes first.
          </p>

          {status === 'success' ? (
            <p className="success-msg">{message}</p>
          ) : (
            <form className="form" onSubmit={handleSubmit}>
              <input
                className="input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Email address"
                autoComplete="email"
              />
              <input
                className="input"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone (optional)"
                autoComplete="tel"
              />
              <button
                className="btn"
                type="submit"
                disabled={status === 'loading'}
              >
                {status === 'loading' ? 'Joining...' : 'Join Waitlist'}
              </button>
            </form>
          )}

          {status === 'error' && (
            <p className="error-msg">{message}</p>
          )}

          {status !== 'success' && (
            <p className="footer-note">Be among the first to experience it.</p>
          )}
        </div>
      </main>
    </>
  )
}