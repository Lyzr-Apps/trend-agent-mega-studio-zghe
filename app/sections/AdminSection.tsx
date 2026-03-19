'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { FiShield, FiTrash2, FiRefreshCw } from 'react-icons/fi'

interface User {
  email: string
  password: string
  name: string
  role: string
}

interface AdminSectionProps {
  currentUserEmail: string
}

export default function AdminSection({ currentUserEmail }: AdminSectionProps) {
  const [users, setUsers] = useState<User[]>([])
  const [statusMsg, setStatusMsg] = useState('')

  const loadUsers = () => {
    try {
      const stored = localStorage.getItem('mtca_users')
      if (stored) setUsers(JSON.parse(stored))
    } catch { setUsers([]) }
  }

  useEffect(() => { loadUsers() }, [])

  const toggleRole = (email: string) => {
    if (email === currentUserEmail) {
      setStatusMsg('Cannot change your own role')
      return
    }
    const updated = users.map(u =>
      u.email === email ? { ...u, role: u.role === 'admin' ? 'user' : 'admin' } : u
    )
    setUsers(updated)
    localStorage.setItem('mtca_users', JSON.stringify(updated))
    setStatusMsg(`Role updated for ${email}`)
    setTimeout(() => setStatusMsg(''), 3000)
  }

  const deleteUser = (email: string) => {
    if (email === currentUserEmail) {
      setStatusMsg('Cannot delete your own account')
      return
    }
    const updated = users.filter(u => u.email !== email)
    setUsers(updated)
    localStorage.setItem('mtca_users', JSON.stringify(updated))
    setStatusMsg(`User ${email} deleted`)
    setTimeout(() => setStatusMsg(''), 3000)
  }

  return (
    <ScrollArea className="flex-1 h-screen">
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight flex items-center gap-2">
              <FiShield className="w-5 h-5 text-primary" /> Admin Panel
            </h2>
            <p className="text-sm text-muted-foreground mt-1">Manage users and roles</p>
          </div>
          <Button variant="outline" size="sm" onClick={loadUsers}>
            <FiRefreshCw className="w-3.5 h-3.5 mr-1.5" /> Refresh
          </Button>
        </div>

        {statusMsg && (
          <div className="bg-primary/10 text-primary text-sm rounded-lg px-3 py-2 border border-primary/20">
            {statusMsg}
          </div>
        )}

        <Card style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Registered Users ({users.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map(user => (
                  <TableRow key={user.email}>
                    <TableCell className="font-medium text-sm">{user.name}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{user.email}</TableCell>
                    <TableCell>
                      <Badge variant={user.role === 'admin' ? 'default' : 'secondary'} className="text-xs">
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleRole(user.email)}
                        disabled={user.email === currentUserEmail}
                      >
                        {user.role === 'admin' ? 'Demote' : 'Promote'}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteUser(user.email)}
                        disabled={user.email === currentUserEmail}
                        className="text-destructive hover:text-destructive"
                      >
                        <FiTrash2 className="w-3.5 h-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </ScrollArea>
  )
}
