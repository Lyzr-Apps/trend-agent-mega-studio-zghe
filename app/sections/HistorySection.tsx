'use client'

import React, { useState, useMemo } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { FiSearch, FiClock, FiChevronLeft, FiChevronRight } from 'react-icons/fi'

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

interface HistorySectionProps {
  reports: Report[]
  onViewReport: (report: Report) => void
}

const ITEMS_PER_PAGE = 6

export default function HistorySection({ reports, onViewReport }: HistorySectionProps) {
  const [search, setSearch] = useState('')
  const [industryFilter, setIndustryFilter] = useState('all')
  const [page, setPage] = useState(1)

  const industries = useMemo(() => {
    const set = new Set<string>()
    if (Array.isArray(reports)) {
      reports.forEach(r => { if (r?.industry) set.add(r.industry) })
    }
    return Array.from(set)
  }, [reports])

  const filtered = useMemo(() => {
    const arr = Array.isArray(reports) ? reports : []
    return arr
      .filter(r => {
        const matchSearch = !search || (r?.topic ?? '').toLowerCase().includes(search.toLowerCase()) || (r?.industry ?? '').toLowerCase().includes(search.toLowerCase())
        const matchIndustry = industryFilter === 'all' || r?.industry === industryFilter
        return matchSearch && matchIndustry
      })
      .sort((a, b) => new Date(b?.generated_at ?? 0).getTime() - new Date(a?.generated_at ?? 0).getTime())
  }, [reports, search, industryFilter])

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
  const currentPage = Math.min(page, totalPages)
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)

  return (
    <ScrollArea className="flex-1 h-screen">
      <div className="max-w-5xl mx-auto p-6 space-y-6">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Report History</h2>
          <p className="text-sm text-muted-foreground mt-1">Browse and search your past market analyses</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search reports..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1) }}
              className="pl-9"
            />
          </div>
          <Select value={industryFilter} onValueChange={(v) => { setIndustryFilter(v); setPage(1) }}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="All Industries" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Industries</SelectItem>
              {industries.map(ind => (
                <SelectItem key={ind} value={ind}>{ind}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {paginated.length === 0 ? (
          <Card className="py-16" style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
            <CardContent className="flex flex-col items-center justify-center text-center">
              <FiClock className="w-10 h-10 text-muted-foreground/40 mb-3" />
              <p className="text-sm font-medium text-muted-foreground">No reports found</p>
              <p className="text-xs text-muted-foreground mt-1">
                {search || industryFilter !== 'all' ? 'Try adjusting your filters' : 'Run a market scan to generate your first report'}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {paginated.map(report => (
              <Card
                key={report.id}
                className="cursor-pointer transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
                style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}
                onClick={() => onViewReport(report)}
              >
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold line-clamp-2">{report?.topic ?? 'Untitled'}</h3>
                    {report?.industry && <Badge variant="secondary" className="text-[10px] flex-shrink-0">{report.industry}</Badge>}
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-3">
                    {report?.executive_summary ?? 'No summary available'}
                  </p>
                  <p className="text-[10px] text-muted-foreground pt-1">
                    {report?.generated_at ? new Date(report.generated_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : ''}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 pt-2">
            <Button variant="outline" size="sm" disabled={currentPage <= 1} onClick={() => setPage(p => p - 1)}>
              <FiChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-sm text-muted-foreground">
              Page {currentPage} of {totalPages}
            </span>
            <Button variant="outline" size="sm" disabled={currentPage >= totalPages} onClick={() => setPage(p => p + 1)}>
              <FiChevronRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </ScrollArea>
  )
}
