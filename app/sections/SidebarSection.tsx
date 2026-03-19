'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { FiTrendingUp, FiBarChart2, FiClock, FiShield, FiLogOut, FiUser } from 'react-icons/fi'

type Screen = 'dashboard' | 'history' | 'admin' | 'report_detail'

interface SidebarSectionProps {
  activeScreen: Screen
  onNavigate: (screen: Screen) => void
  userName: string
  userRole: string
  onLogout: () => void
}

export default function SidebarSection({ activeScreen, onNavigate, userName, userRole, onLogout }: SidebarSectionProps) {
  const navItems: { id: Screen; label: string; icon: React.ReactNode; adminOnly?: boolean }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <FiBarChart2 className="w-4 h-4" /> },
    { id: 'history', label: 'History', icon: <FiClock className="w-4 h-4" /> },
    { id: 'admin', label: 'Admin Panel', icon: <FiShield className="w-4 h-4" />, adminOnly: true },
  ]

  return (
    <div className="w-64 h-screen flex flex-col border-r border-border bg-card" style={{ background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(16px)' }}>
      <div className="p-5 flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
          <FiTrendingUp className="w-4 h-4 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-sm font-semibold tracking-tight leading-tight">Market Trend</h1>
          <p className="text-xs text-muted-foreground leading-tight">Aggregator</p>
        </div>
      </div>

      <Separator />

      <nav className="flex-1 p-3 space-y-1">
        {navItems.map(item => {
          if (item.adminOnly && userRole !== 'admin') return null
          const isActive = activeScreen === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          )
        })}
      </nav>

      <Separator />

      <div className="p-4 space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <FiUser className="w-3.5 h-3.5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{userName}</p>
            <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
              {userRole}
            </Badge>
          </div>
        </div>
        <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground" onClick={onLogout}>
          <FiLogOut className="w-3.5 h-3.5 mr-2" />
          Sign Out
        </Button>
      </div>
    </div>
  )
}
