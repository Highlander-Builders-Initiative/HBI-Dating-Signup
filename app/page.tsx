'use client'
import { useState } from 'react'
import { joinWaitlist } from './actions'

export default function Home() {
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault()
    setStatus('loading')
    const result = await joinWaitlist(email, phone || undefined)

    if (result.success) {
      setStatus('success')
      setMessage("You're on the list!")
    } else {
      setStatus('error')
      setMessage(result.error || 'Something went wrong')
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-sm">
        <h1 className="text-3xl font-bold mb-2">Join the Waitlist</h1>
        <p className="text-gray-500 mb-6">Be the first to know when we launch.</p>

        {status === 'success' ? (
          <p className="text-green-600 font-medium">{message}</p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="border rounded-lg px-4 py-2 text-sm"
            />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 (000) 000-0000"
              className="border rounded-lg px-4 py-2 text-sm"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="bg-black text-white px-4 py-2 rounded-lg text-sm disabled:opacity-50"
            >
              {status === 'loading' ? 'Joining...' : 'Join Waitlist'}
            </button>
          </form>
        )}

        {status === 'error' && (
          <p className="text-red-500 text-sm mt-2">{message}</p>
        )}
      </div>
    </main>
  )
}