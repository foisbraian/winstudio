import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, ArrowRight, Video, Zap, Sparkles, MoveRight } from 'lucide-react'
import { supabase } from './lib/supabase'
import introVideo from './assets/intro.mp4'

function App() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle, loading, success, error
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email) return
    setStatus('loading')
    try {
      const { error } = await supabase
        .from('waitlist')
        .insert([{ email }])

      if (error) {
        if (error.code === '23505') {
          setMessage("You're already on the list! We'll notify you soon.")
        } else {
          setMessage('There was an error. Please try again.')
        }
        setStatus('error')
      } else {
        setStatus('success')
        setMessage("Awesome! You're now part of WinStudio. We'll notify you soon.")
      }
    } catch (err) {
      setStatus('error')
      setMessage('Something went wrong. Please try again.')
    }
  }

  return (
    <>
      {/* Navigation */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="logo-container">
          <img src="/logo-winstudio.png" alt="WinStudio Logo" className="logo-img" />
          <span>WinStudio</span>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            The ultimate screen recorder <br />
            <span className="gradient-text">for Windows.</span>
          </motion.h1>

          <motion.p 
            className="subtitle"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            Screen Studio quality, native performance. Create professional demo videos, tutorials, and social content in seconds.
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div 
                  className="glass" 
                  style={{ padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '1rem', border: '1px solid var(--primary)' }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <CheckCircle color="var(--primary)" />
                  <span>{message}</span>
                </motion.div>
              ) : (
                <form className="waitlist-form" onSubmit={handleSubmit}>
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="waitlist-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status === 'loading'}
                    required
                  />
                  <button className="btn-primary" disabled={status === 'loading'}>
                    {status === 'loading' ? 'Joining...' : 'Get Early Access'}
                    <ArrowRight size={18} />
                  </button>
                </form>
              )}
            </AnimatePresence>
            {status === 'error' && (
              <p style={{ color: '#ff4b4b', marginTop: '1rem', fontSize: '0.9rem' }}>{message}</p>
            )}
          </motion.div>
        </div>

        {/* Video Showcase (Screen Studio Style) */}
        <motion.div
          className="hero-video-container"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <video
            className="hero-video"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src={introVideo} type="video/mp4" />
          </video>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="features">
        <motion.h2 
          style={{ textAlign: 'center', marginBottom: '4rem', fontSize: '2.5rem' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Built for <span className="gradient-text">High Performance.</span>
        </motion.h2>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem' 
        }}>
          {[
            {
              icon: <Video color="var(--primary)" />,
              title: "Native Performance",
              desc: "Optimized for Windows. Record 4K 60fps with zero lag using GPU acceleration."
            },
            {
              icon: <Zap color="var(--primary)" />,
              title: "Auto-Zoom & Focus",
              desc: "AI-driven zoom that follows your mouse and clicks automatically. No keyframes needed."
            },
            {
              icon: <Sparkles color="var(--primary)" />,
              title: "Pro Effects",
              desc: "Dynamic backgrounds, cursor highlighting, and motion blur. Ready for social media."
            }
          ].map((feat, i) => (
            <motion.div 
              key={i}
              className="glass"
              style={{ padding: '2.5rem', transition: 'all 0.3s' }}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5, background: 'rgba(255,255,255,0.05)' }}
            >
              <div style={{ marginBottom: '1.5rem', background: 'rgba(0, 229, 255, 0.1)', padding: '0.75rem', borderRadius: '12px', display: 'inline-block' }}>
                {feat.icon}
              </div>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>{feat.title}</h3>
              <p style={{ color: 'var(--text-dim)' }}>{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Social Proof Placeholder */}
      <section style={{ textAlign: 'center', background: 'linear-gradient(to bottom, transparent, rgba(0, 229, 255, 0.05), transparent)' }}>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ fontSize: '1.1rem', color: 'var(--text-dim)', marginBottom: '2rem' }}
        >
          Coming soon to <span style={{ fontWeight: 'bold', color: '#fff' }}>Windows 10 & 11</span>
        </motion.p>
      </section>

      {/* Final CTA */}
      <section style={{ textAlign: 'center', padding: '120px 0' }}>
        <div className="glass" style={{ padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Be the first to know.</h2>
          <p style={{ color: 'var(--text-dim)', marginBottom: '2rem' }}>Join the waitlist and get a lifetime discount when we launch.</p>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            {status !== 'success' && (
              <button className="btn-primary" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                Join the Waitlist <MoveRight size={18} />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '4rem 0', borderTop: '1px solid var(--glass-border)', textAlign: 'center', color: 'var(--text-dim)' }}>
        <div className="logo-container" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
          <img src="/logo-winstudio.png" alt="WinStudio Logo" className="logo-img" />
          <span style={{ color: '#fff' }}>WinStudio</span>
        </div>
        <p>© 2026 WinStudio. Built with ❤️ for Windows creators.</p>
      </footer>

      {/* Background Decor */}
      <div style={{
        position: 'fixed',
        top: '20%',
        right: '-10%',
        width: '400px',
        height: '400px',
        background: 'var(--primary)',
        filter: 'blur(150px)',
        opacity: '0.05',
        zIndex: -1,
        borderRadius: '50%'
      }}></div>
      <div style={{
        position: 'fixed',
        bottom: '10%',
        left: '-5%',
        width: '300px',
        height: '300px',
        background: 'var(--secondary)',
        filter: 'blur(120px)',
        opacity: '0.05',
        zIndex: -1,
        borderRadius: '50%'
      }}></div>
    </>
  )
}

export default App