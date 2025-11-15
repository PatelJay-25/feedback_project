import React, { useState } from 'react'
import { Send, AlertCircle, CheckCircle, Mail, User, MessageSquare, Star } from 'lucide-react'

export default function FeedbackForm({ onSuccess, apiBase }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [rating, setRating] = useState(5)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [emailError, setEmailError] = useState('')

  const validateEmail = (e) => {
    const value = e.target.value
    setEmail(value)
    
    if (value.trim() === '') {
      setEmailError('')
      return
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(value)) {
      setEmailError('Please enter a valid email with @')
    } else {
      setEmailError('')
    }
  }

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess(false)
    
    if (!name.trim()) {
      setError('Name is required.')
      return
    }
    
    if (!message.trim()) {
      setError('Message is required.')
      return
    }

    if (email.trim() !== '' && !email.includes('@')) {
      setError('Email must contain @ symbol')
      return
    }

    setLoading(true)
    try {
      const res = await fetch(`${apiBase}/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email: email || null, message, rating })
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Failed to submit')
      }
      setName('')
      setEmail('')
      setMessage('')
      setRating(5)
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
      onSuccess && onSuccess()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="h-full flex flex-col">
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6 text-white">
        <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2">
          <Send className="w-5 h-5 md:w-6 md:h-6" />
          Share Your Feedback
        </h2>
        <p className="text-blue-100 text-sm mt-1">Your input helps us improve</p>
      </div>

      <form onSubmit={submit} className="flex-1 p-6 md:p-8 space-y-4 overflow-y-auto">
        {/* Name Field */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
            <User className="w-4 h-4 text-blue-600" />
            Name
          </label>
          <input 
            value={name} 
            onChange={e => setName(e.target.value)} 
            placeholder="Your name"
            className="w-full px-4 py-2.5 rounded-lg border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-colors bg-slate-50 text-slate-900 placeholder-slate-400"
          />
        </div>

        {/* Email Field */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
            <Mail className="w-4 h-4 text-blue-600" />
            Email <span className="text-xs font-normal text-slate-500">(optional)</span>
          </label>
          <input 
            value={email} 
            onChange={validateEmail} 
            placeholder="your@email.com (must include @)"
            type="email"
            className={`w-full px-4 py-2.5 rounded-lg border-2 focus:outline-none transition-colors bg-slate-50 text-slate-900 placeholder-slate-400 ${
              emailError ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-blue-500'
            }`}
          />
          {emailError && (
            <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {emailError}
            </p>
          )}
        </div>

        {/* Message Field */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-blue-600" />
            Message
          </label>
          <textarea 
            value={message} 
            onChange={e => setMessage(e.target.value)} 
            placeholder="Tell us what you think..."
            rows={4} 
            className="w-full px-4 py-2.5 rounded-lg border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-colors bg-slate-50 text-slate-900 placeholder-slate-400 resize-none"
          />
        </div>

        {/* Rating Field */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
            <Star className="w-4 h-4 text-blue-600" />
            Rating
          </label>
          <div className="grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRating(r)}
                className={`py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 ${
                  rating === r
                    ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg scale-105'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-500 mt-2">
            {rating === 5 && '😄 Excellent'}
            {rating === 4 && '🙂 Good'}
            {rating === 3 && '😐 Okay'}
            {rating === 2 && '😕 Poor'}
            {rating === 1 && '😞 Terrible'}
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded flex gap-2 items-start">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded flex gap-2 items-start">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-green-700">Feedback submitted successfully!</p>
          </div>
        )}

        {/* Submit Button */}
        <button 
          type="submit" 
          disabled={loading || !!emailError} 
          className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 text-sm md:text-base"
        >
          <Send className="w-4 h-4" />
          {loading ? 'Sending...' : 'Send Feedback'}
        </button>
      </form>
    </div>
  )
}
