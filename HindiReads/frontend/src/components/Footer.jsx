import React, { useState } from 'react'
import { Link } from "react-router-dom"
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa"
import axios from 'axios'
import Swal from 'sweetalert2'
import getBaseUrl from '../utils/baseURL'

const Footer = () => {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubscribe = async (event) => {
    event.preventDefault()
    
    if (!name || !email) {
        Swal.fire({ icon: 'warning', title: 'Missing fields', text: 'Please enter your name and email.' })
        return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
        Swal.fire({ icon: 'warning', title: 'Invalid email', text: 'Please enter a valid email address.' })
        return
    }

    setLoading(true)
    try {
        await axios.post(`${getBaseUrl()}/api/subscribers`, { name, email })
        Swal.fire({ icon: 'success', title: 'Subscribed', text: 'New Hindi reads will reach you first.' })
        setName('')
        setEmail('')
    } catch (error) {
        const message = error.response?.data?.message || 'Failed to subscribe'
        Swal.fire({ icon: 'error', title: 'Error', text: message })
    } finally {
        setLoading(false)
    }
  }

  return (
    <footer className="mx-auto max-w-screen-2xl px-4 pb-6 pt-10">
      <div className="premium-panel overflow-hidden">
        <div className="grid gap-8 p-6 md:grid-cols-[1.1fr_0.9fr] md:p-10">
          <div>
            <Link to="/" className="mb-5 inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-xl font-black text-white shadow-lg shadow-blue-500/25">H</span>
              <span className="text-2xl font-black text-ink dark:text-white">HindiReads</span>
            </Link>
            <p className="max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300">
              Premium Hindi book store for fiction, biography, science, business, self-help and more. Browse freely, then login when you are ready to save favourites or place an order.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {['Home', 'Books', 'Services', 'Contact'].map((item) => (
                <Link
                  key={item}
                  to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                  className="chip hover:border-primary hover:text-primary"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubscribe} className="rounded-2xl border border-slate-200 bg-white/70 p-5 dark:border-white/10 dark:bg-slate-950/50">
            <p className="mb-4 text-lg font-black text-ink dark:text-white">Get new arrivals</p>
            <div className="grid gap-3">
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="input-premium"
              />
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="input-premium"
                />
                <button disabled={loading} className="btn-primary whitespace-nowrap">
                  {loading ? 'Joining...' : 'Subscribe'}
                </button>
              </div>
            </div>
          </form>
        </div>

        <div className="flex flex-col gap-4 border-t border-slate-200 px-6 py-5 dark:border-white/10 md:flex-row md:items-center md:justify-between md:px-10">
          <div className="flex flex-wrap gap-4 text-sm font-semibold text-slate-500 dark:text-slate-400">
            <Link to="/privacy" className="hover:text-primary">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary">Terms of Service</Link>
          </div>
          <div className="flex gap-3">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="Facebook">
              <FaFacebook />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="Instagram">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
