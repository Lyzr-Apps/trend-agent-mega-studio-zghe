'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { FiChevronLeft, FiTrendingUp, FiAlertTriangle, FiTarget, FiBookOpen, FiBarChart2, FiLink } from 'react-icons/fi'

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

interface ReportDetailSectionProps {
  report: Report | null
  onBack: () => void
}

function renderMarkdown(text: string) {
  if (!text) return null
  return (
    <div className="space-y-2">
      {text.split('\n').map((line, i) => {
        if (line.startsWith('### ')) return <h4 key={i} className="font-semibold text-sm mt-3 mb-1">{line.slice(4)}</h4>
        if (line.startsWith('## ')) return <h3 key={i} className="font-semibold text-base mt-3 mb-1">{line.slice(3)}</h3>
        if (line.startsWith('# ')) return <h2 key={i} className="font-bold text-lg mt-4 mb-2">{line.slice(2)}</h2>
        if (line.startsWith('- ') || line.startsWith('* ')) return <li key={i} className="ml-4 list-disc text-sm">{formatInline(line.slice(2))}</li>
        if (/^\d+\.\s/.test(line)) return <li key={i} className="ml-4 list-decimal text-sm">{formatInline(line.replace(/^\d+\.\s/, ''))}</li>
        if (!line.trim()) return <div key={i} className="h-1" />
        return <p key={i} className="text-sm leading-relaxed">{formatInline(line)}</p>
      })}
    </div>
  )
}

function formatInline(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  if (parts.length === 1) return text
  return parts.map((part, i) => i % 2 === 1 ? <strong key={i} className="font-semibold">{part}</strong> : part)
}

export default function ReportDetailSection({ report, onBack }: ReportDetailSectionProps) {
  if (!report) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-muted-foreground">No report selected</p>
      </div>
    )
  }

  const insights = Array.isArray(report.key_insights) ? report.key_insights : []
  const patterns = Array.isArray(report.emerging_patterns) ? report.emerging_patterns : []
  const risks = Array.isArray(report.risks) ? report.risks : []
  const opportunities = Array.isArray(report.opportunities) ? report.opportunities : []
  const recommendations = Array.isArray(report.recommendations) ? report.recommendations : []
  const sources = Array.isArray(report.sources) ? report.sources : []

  return (
    <ScrollArea className="flex-1 h-screen">
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <FiChevronLeft className="w-4 h-4 mr-1" /> Back
          </Button>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-semibold tracking-tight">{report.topic || 'Untitled Report'}</h1>
            {report.industry && <Badge variant="secondary">{report.industry}</Badge>}
          </div>
          {report.generated_at && (
            <p className="text-xs text-muted-foreground">
              Generated: {new Date(report.generated_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          )}
        </div>

        {report.executive_summary && (
          <Card style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <FiBookOpen className="w-4 h-4 text-primary" /> Executive Summary
              </CardTitle>
            </CardHeader>
            <CardContent>{renderMarkdown(report.executive_summary)}</CardContent>
          </Card>
        )}

        {insights.length > 0 && (
          <Card style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <FiTarget className="w-4 h-4 text-primary" /> Key Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {insights.map((item, i) => (
                <div key={i} className="p-3 rounded-lg bg-secondary/50">
                  <h4 className="text-sm font-semibold mb-1">{item?.title ?? ''}</h4>
                  <p className="text-sm text-muted-foreground">{item?.description ?? ''}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {patterns.length > 0 && (
          <Card style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <FiTrendingUp className="w-4 h-4 text-primary" /> Emerging Patterns
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {patterns.map((item, i) => (
                <div key={i} className="p-3 rounded-lg bg-secondary/50">
                  <h4 className="text-sm font-semibold mb-1">{item?.pattern ?? ''}</h4>
                  <p className="text-sm text-muted-foreground">{item?.impact ?? ''}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {report.market_outlook && (
          <Card style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <FiBarChart2 className="w-4 h-4 text-primary" /> Market Outlook
              </CardTitle>
            </CardHeader>
            <CardContent>{renderMarkdown(report.market_outlook)}</CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {risks.length > 0 && (
            <Card style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <FiAlertTriangle className="w-4 h-4 text-destructive" /> Risks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {risks.map((r, i) => (
                    <li key={i} className="text-sm flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-1.5 flex-shrink-0" />
                      {r ?? ''}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {opportunities.length > 0 && (
            <Card style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <FiTarget className="w-4 h-4 text-primary" /> Opportunities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {opportunities.map((o, i) => (
                    <li key={i} className="text-sm flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                      {o ?? ''}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>

        {recommendations.length > 0 && (
          <Card style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-2 list-decimal list-inside">
                {recommendations.map((r, i) => (
                  <li key={i} className="text-sm">{r ?? ''}</li>
                ))}
              </ol>
            </CardContent>
          </Card>
        )}

        {report.full_report && (
          <Card style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Full Report</CardTitle>
            </CardHeader>
            <CardContent>{renderMarkdown(report.full_report)}</CardContent>
          </Card>
        )}

        {sources.length > 0 && (
          <Card style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <FiLink className="w-4 h-4 text-primary" /> Sources
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1">
                {sources.map((s, i) => (
                  <li key={i} className="text-sm text-muted-foreground">
                    {(s ?? '').startsWith('http') ? (
                      <a href={s} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{s}</a>
                    ) : (s ?? '')}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        <div className="h-8" />
      </div>
    </ScrollArea>
  )
}
