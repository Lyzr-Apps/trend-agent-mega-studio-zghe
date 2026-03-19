'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { FiTrendingUp, FiLoader } from 'react-icons/fi'

interface User {
  email: string
  password: string
  name: string
  role: string
}

interface LoginSectionProps {
  onLogin: (user: User) => void
}

export default function LoginSection({ onLogin }: LoginSectionProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const initUsers = (): User[] => {
    if (typeof window === 'undefined') return []
    const stored = localStorage.getItem('mtca_users')
    if (stored) {
      try { return JSON.parse(stored) } catch { return [] }
    }
    const defaultUsers: User[] = [
      { email: 'admin@market.com', password: 'admin123', name: 'Admin', role: 'admin' }
    ]
    localStorage.setItem('mtca_users', JSON.stringify(defaultUsers))
    return defaultUsers
  }

  const handleLogin = () => {
    setError('')
    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }
    setLoading(true)
    setTimeout(() => {
      const users = initUsers()
      const found = users.find(u => u.email === email && u.password === password)
      if (found) {
        localStorage.setItem('mtca_current_user', JSON.stringify(found))
        onLogin(found)
      } else {
        setError('Invalid email or password')
      }
      setLoading(false)
    }, 400)
  }

  const handleSignup = () => {
    setError('')
    if (!name || !email || !password) {
      setError('Please fill in all fields')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    setLoading(true)
    setTimeout(() => {
      const users = initUsers()
      if (users.find(u => u.email === email)) {
        setError('An account with this email already exists')
        setLoading(false)
        return
      }
      const newUser: User = { email, password, name, role: 'user' }
      users.push(newUser)
      localStorage.setItem('mtca_users', JSON.stringify(users))
      localStorage.setItem('mtca_current_user', JSON.stringify(newUser))
      onLogin(newUser)
      setLoading(false)
    }, 400)
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: 'linear-gradient(135deg, hsl(160 40% 94%) 0%, hsl(180 35% 93%) 30%, hsl(160 35% 95%) 60%, hsl(140 40% 94%) 100%)' }}
    >
      <Card className="w-full max-w-md shadow-lg" style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
        <CardHeader className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <FiTrendingUp className="w-5 h-5 text-primary-foreground" />
            </div>
          </div>
          <CardTitle className="text-xl font-semibold tracking-tight">
            {mode === 'login' ? 'Welcome Back' : 'Create Account'}
          </CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            {mode === 'login'
              ? 'Sign in to Market Trend Aggregator'
              : 'Get started with Market Trend Aggregator'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <div className="bg-destructive/10 text-destructive text-sm rounded-lg px-3 py-2 border border-destructive/20">
              {error}
            </div>
          )}

          {mode === 'signup' && (
            <div className="space-y-1.5">
              <Label htmlFor="name" className="text-sm font-medium">Full Name</Label>
              <Input
                id="name"
                placeholder="Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="email" className="text-sm font-medium">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (mode === 'login' ? handleLogin() : handleSignup())}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="password" className="text-sm font-medium">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (mode === 'login' ? handleLogin() : handleSignup())}
            />
          </div>

          <Button
            className="w-full"
            onClick={mode === 'login' ? handleLogin : handleSignup}
            disabled={loading}
          >
            {loading && <FiLoader className="mr-2 h-4 w-4 animate-spin" />}
            {mode === 'login' ? 'Log In' : 'Create Account'}
          </Button>

          <div className="text-center text-sm text-muted-foreground">
            {mode === 'login' ? (
              <>
                {"Don't have an account? "}
                <button
                  onClick={() => { setMode('signup'); setError('') }}
                  className="text-primary font-medium hover:underline"
                >
                  Sign Up
                </button>
              </>
            ) : (
              <>
                {'Already have an account? '}
                <button
                  onClick={() => { setMode('login'); setError('') }}
                  className="text-primary font-medium hover:underline"
                >
                  Log In
                </button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
