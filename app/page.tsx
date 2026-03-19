'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { callAIAgent } from '@/lib/aiAgent'
import LoginSection from './sections/LoginSection'
import SidebarSection from './sections/SidebarSection'
import DashboardSection from './sections/DashboardSection'
import ReportDetailSection from './sections/ReportDetailSection'
import HistorySection from './sections/HistorySection'
import AdminSection from './sections/AdminSection'

const MANAGER_AGENT_ID = '69bbb7d2d2f7c074eaba91fb'

type Screen = 'dashboard' | 'history' | 'admin' | 'report_detail'

interface User {
  email: string
  password: string
  name: string
  role: string
}

interface Report {
  id: string
  topic: string
  industry: string
  executive_summary: string
  key_insights: { title: string; description: string }[]
  emerging_patterns: { pattern: string; impact: string }[]
  market_outlook: string
  risks: string[]
  opportunities: string[]
  recommendations: string[]
  full_report: string
  sources: string[]
  generated_at: string
}

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, error: '' }
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
          <div className="text-center p-8 max-w-md">
            <h2 className="text-xl font-semibold mb-2">Something went wrong</h2>
            <p className="text-muted-foreground mb-4 text-sm">{this.state.error}</p>
            <button
              onClick={() => this.setState({ hasError: false, error: '' })}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm"
            >
              Try again
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

export default function Page() {
  const [user, setUser] = useState<User | null>(null)
  const [screen, setScreen] = useState<Screen>('dashboard')
  const [reports, setReports] = useState<Report[]>([])
  const [scanning, setScanning] = useState(false)
  const [latestReport, setLatestReport] = useState<Report | null>(null)
  const [selectedReport, setSelectedReport] = useState<Report | null>(null)
  const [activeAgentId, setActiveAgentId] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    try {
      const storedUser = localStorage.getItem('mtca_current_user')
      if (storedUser) setUser(JSON.parse(storedUser))

      const storedReports = localStorage.getItem('mtca_reports')
      if (storedReports) {
        const parsed = JSON.parse(storedReports)
        if (Array.isArray(parsed)) setReports(parsed)
      }

      const storedUsers = localStorage.getItem('mtca_users')
      if (!storedUsers) {
        localStorage.setItem('mtca_users', JSON.stringify([
          { email: 'admin@market.com', password: 'admin123', name: 'Admin', role: 'admin' }
        ]))
      }
    } catch { /* ignore */ }
  }, [mounted])

  const saveReports = useCallback((updated: Report[]) => {
    setReports(updated)
    try { localStorage.setItem('mtca_reports', JSON.stringify(updated)) } catch { /* */ }
  }, [])

  const handleScan = useCallback(async (topic: string) => {
    setScanning(true)
    setActiveAgentId(MANAGER_AGENT_ID)
    setLatestReport(null)

    try {
      const result = await callAIAgent(`Analyze market trends for: ${topic}`, MANAGER_AGENT_ID)

      if (result?.success) {
        const data = result?.response?.result ?? {}
        const report: Report = {
          id: `report-${Date.now()}`,
          topic: data?.topic ?? topic,
          industry: data?.industry ?? topic,
          executive_summary: data?.executive_summary ?? '',
          key_insights: Array.isArray(data?.key_insights) ? data.key_insights : [],
          emerging_patterns: Array.isArray(data?.emerging_patterns) ? data.emerging_patterns : [],
          market_outlook: data?.market_outlook ?? '',
          risks: Array.isArray(data?.risks) ? data.risks : [],
          opportunities: Array.isArray(data?.opportunities) ? data.opportunities : [],
          recommendations: Array.isArray(data?.recommendations) ? data.recommendations : [],
          full_report: data?.full_report ?? '',
          sources: Array.isArray(data?.sources) ? data.sources : [],
          generated_at: data?.generated_at ?? new Date().toISOString()
        }
        setLatestReport(report)
        const updated = [report, ...reports]
        saveReports(updated)
      }
    } catch (err) {
      console.error('Scan failed:', err)
    } finally {
      setScanning(false)
      setActiveAgentId(null)
    }
  }, [reports, saveReports])

  const handleLogin = useCallback((u: User) => {
    setUser(u)
  }, [])

  const handleLogout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('mtca_current_user')
    setScreen('dashboard')
    setLatestReport(null)
    setSelectedReport(null)
  }, [])

  const handleViewReport = useCallback((report: Report) => {
    setSelectedReport(report)
    setScreen('report_detail')
  }, [])

  const handleNavigate = useCallback((s: Screen) => {
    setScreen(s)
    setSelectedReport(null)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!user) {
    return (
      <ErrorBoundary>
        <LoginSection onLogin={handleLogin} />
      </ErrorBoundary>
    )
  }

  return (
    <ErrorBoundary>
      <div
        className="min-h-screen flex bg-background text-foreground font-sans"
        style={{ background: 'linear-gradient(135deg, hsl(160 40% 94%) 0%, hsl(180 35% 93%) 30%, hsl(160 35% 95%) 60%, hsl(140 40% 94%) 100%)' }}
      >
        <SidebarSection
          activeScreen={screen === 'report_detail' ? 'dashboard' : screen}
          onNavigate={handleNavigate}
          userName={user.name}
          userRole={user.role}
          onLogout={handleLogout}
        />

        {screen === 'dashboard' && (
          <DashboardSection
            reports={reports}
            onScan={handleScan}
            scanning={scanning}
            latestReport={latestReport}
            onViewReport={handleViewReport}
            activeAgentId={activeAgentId}
          />
        )}

        {screen === 'report_detail' && (
          <ReportDetailSection
            report={selectedReport}
            onBack={() => setScreen('dashboard')}
          />
        )}

        {screen === 'history' && (
          <HistorySection
            reports={reports}
            onViewReport={handleViewReport}
          />
        )}

        {screen === 'admin' && user.role === 'admin' && (
          <AdminSection currentUserEmail={user.email} />
        )}

        {screen === 'admin' && user.role !== 'admin' && (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-muted-foreground text-sm">Access denied. Admin role required.</p>
          </div>
        )}
      </div>
    </ErrorBoundary>
  )
}
