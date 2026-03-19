'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Skeleton } from '@/components/ui/skeleton'
import { FiSearch, FiTrendingUp, FiLoader, FiTarget, FiAlertTriangle, FiBookOpen, FiBarChart2, FiLink, FiActivity } from 'react-icons/fi'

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

interface DashboardSectionProps {
  reports: Report[]
  onScan: (topic: string) => Promise<void>
  scanning: boolean
  latestReport: Report | null
  onViewReport: (report: Report) => void
  activeAgentId: string | null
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

const SAMPLE_REPORT: Report = {
  id: 'sample-1',
  topic: 'Artificial Intelligence in Healthcare',
  industry: 'Healthcare Technology',
  executive_summary: 'The AI healthcare market is experiencing unprecedented growth, projected to reach $187.95 billion by 2030. Key drivers include advances in natural language processing, diagnostic imaging AI, and personalized medicine platforms.',
  key_insights: [
    { title: 'Diagnostic AI Accuracy', description: 'AI diagnostic tools now match or exceed human radiologists in detecting certain cancers, with accuracy rates above 94%.' },
    { title: 'Drug Discovery Acceleration', description: 'AI-powered drug discovery platforms are reducing development timelines from 10 years to approximately 3-4 years.' },
    { title: 'Telehealth Integration', description: 'AI-powered virtual health assistants are being integrated into telehealth platforms, improving patient triage by 60%.' }
  ],
  emerging_patterns: [
    { pattern: 'Federated Learning', impact: 'Enables training on distributed hospital data without sharing sensitive patient information, addressing HIPAA concerns.' },
    { pattern: 'Multimodal AI Models', impact: 'Combining imaging, genomics, and clinical data for more comprehensive diagnostic capabilities.' }
  ],
  market_outlook: 'The healthcare AI market is set for sustained growth through 2030. Regulatory bodies are creating clearer pathways for AI medical device approvals, which will accelerate adoption.',
  risks: ['Regulatory uncertainty in emerging markets', 'Data privacy and bias concerns', 'Integration challenges with legacy hospital systems'],
  opportunities: ['Expansion into mental health AI applications', 'AI-powered personalized treatment plans', 'Predictive analytics for hospital operations'],
  recommendations: ['Invest in explainable AI solutions for clinical trust', 'Partner with hospital systems for real-world validation', 'Focus on regulatory-first development approaches'],
  full_report: 'The convergence of artificial intelligence and healthcare represents one of the most transformative intersections in modern technology...',
  sources: ['https://www.grandviewresearch.com/industry-analysis/artificial-intelligence-ai-healthcare-market', 'WHO Digital Health Guidelines 2024', 'Nature Medicine AI Diagnostics Review'],
  generated_at: '2026-03-18T10:30:00Z'
}

export default function DashboardSection({ reports, onScan, scanning, latestReport, onViewReport, activeAgentId }: DashboardSectionProps) {
  const [topic, setTopic] = useState('')
  const [showSample, setShowSample] = useState(false)

  const handleScan = () => {
    if (!topic.trim()) return
    onScan(topic.trim())
  }

  const displayReport = showSample ? SAMPLE_REPORT : latestReport
  const recentReports = Array.isArray(reports) ? reports.slice(0, 6) : []

  return (
    <ScrollArea className="flex-1 h-screen">
      <div className="max-w-5xl mx-auto p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Dashboard</h2>
            <p className="text-sm text-muted-foreground mt-0.5">Scan markets and uncover trends</p>
          </div>
          <div className="flex items-center gap-2">
            <Label htmlFor="sample-toggle" className="text-xs text-muted-foreground">Sample Data</Label>
            <Switch id="sample-toggle" checked={showSample} onCheckedChange={setShowSample} />
          </div>
        </div>

        {/* Scan Form */}
        <Card style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
          <CardContent className="p-5">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Enter industry or topic to analyze..."
                  value={showSample ? 'Artificial Intelligence in Healthcare' : topic}
                  onChange={(e) => setTopic(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleScan()}
                  className="pl-9"
                  disabled={scanning || showSample}
                />
              </div>
              <Button onClick={handleScan} disabled={scanning || showSample || !topic.trim()}>
                {scanning ? (
                  <><FiLoader className="w-4 h-4 mr-2 animate-spin" /> Scanning...</>
                ) : (
                  <><FiTrendingUp className="w-4 h-4 mr-2" /> Run Market Scan</>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Agent Status */}
        {activeAgentId && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <FiActivity className="w-3.5 h-3.5 text-primary animate-pulse" />
            <span>Market Trend Manager is analyzing...</span>
          </div>
        )}

        {/* Scanning Skeleton */}
        {scanning && (
          <Card style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <FiLoader className="w-5 h-5 text-primary animate-spin" />
                <span className="text-sm font-medium">Scanning markets and synthesizing trends...</span>
              </div>
              <div className="space-y-3">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-20 w-full" />
                <div className="grid grid-cols-2 gap-3">
                  <Skeleton className="h-16 w-full" />
                  <Skeleton className="h-16 w-full" />
                </div>
                <Skeleton className="h-4 w-2/3" />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Report Result */}
        {!scanning && displayReport && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-lg font-semibold">{displayReport.topic || 'Analysis Result'}</h3>
              {displayReport.industry && <Badge variant="secondary">{displayReport.industry}</Badge>}
              {showSample && <Badge variant="outline" className="text-xs">Sample</Badge>}
            </div>

            {displayReport.executive_summary && (
              <Card style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <FiBookOpen className="w-4 h-4 text-primary" /> Executive Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>{renderMarkdown(displayReport.executive_summary)}</CardContent>
              </Card>
            )}

            {(Array.isArray(displayReport.key_insights) ? displayReport.key_insights : []).length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {(Array.isArray(displayReport.key_insights) ? displayReport.key_insights : []).map((ins, i) => (
                  <Card key={i} style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-2 mb-1.5">
                        <FiTarget className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" />
                        <h4 className="text-sm font-semibold">{ins?.title ?? ''}</h4>
                      </div>
                      <p className="text-xs text-muted-foreground">{ins?.description ?? ''}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {(Array.isArray(displayReport.emerging_patterns) ? displayReport.emerging_patterns : []).length > 0 && (
              <Card style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <FiTrendingUp className="w-4 h-4 text-primary" /> Emerging Patterns
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {(Array.isArray(displayReport.emerging_patterns) ? displayReport.emerging_patterns : []).map((p, i) => (
                    <div key={i} className="p-3 rounded-lg bg-secondary/50">
                      <h4 className="text-sm font-semibold">{p?.pattern ?? ''}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{p?.impact ?? ''}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {(Array.isArray(displayReport.risks) ? displayReport.risks : []).length > 0 && (
                <Card style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <FiAlertTriangle className="w-4 h-4 text-destructive" /> Risks
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-1.5">
                      {(Array.isArray(displayReport.risks) ? displayReport.risks : []).map((r, i) => (
                        <li key={i} className="text-xs flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-1 flex-shrink-0" />
                          {r ?? ''}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
              {(Array.isArray(displayReport.opportunities) ? displayReport.opportunities : []).length > 0 && (
                <Card style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <FiTarget className="w-4 h-4 text-primary" /> Opportunities
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-1.5">
                      {(Array.isArray(displayReport.opportunities) ? displayReport.opportunities : []).map((o, i) => (
                        <li key={i} className="text-xs flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1 flex-shrink-0" />
                          {o ?? ''}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </div>

            {displayReport.market_outlook && (
              <Card style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <FiBarChart2 className="w-4 h-4 text-primary" /> Market Outlook
                  </CardTitle>
                </CardHeader>
                <CardContent>{renderMarkdown(displayReport.market_outlook)}</CardContent>
              </Card>
            )}

            {(Array.isArray(displayReport.recommendations) ? displayReport.recommendations : []).length > 0 && (
              <Card style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Recommendations</CardTitle>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-1.5 list-decimal list-inside">
                    {(Array.isArray(displayReport.recommendations) ? displayReport.recommendations : []).map((r, i) => (
                      <li key={i} className="text-xs">{r ?? ''}</li>
                    ))}
                  </ol>
                </CardContent>
              </Card>
            )}

            {(Array.isArray(displayReport.sources) ? displayReport.sources : []).length > 0 && (
              <Card style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <FiLink className="w-4 h-4 text-primary" /> Sources
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1">
                    {(Array.isArray(displayReport.sources) ? displayReport.sources : []).map((s, i) => (
                      <li key={i} className="text-xs text-muted-foreground">
                        {(s ?? '').startsWith('http') ? (
                          <a href={s} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{s}</a>
                        ) : (s ?? '')}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Recent Reports */}
        {!showSample && recentReports.length > 0 && (
          <>
            <Separator />
            <div>
              <h3 className="text-sm font-semibold mb-3">Recent Reports</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {recentReports.map(report => (
                  <Card
                    key={report.id}
                    className="cursor-pointer transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
                    style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}
                    onClick={() => onViewReport(report)}
                  >
                    <CardContent className="p-4 space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-semibold line-clamp-1">{report?.topic ?? 'Untitled'}</h4>
                        {report?.industry && <Badge variant="secondary" className="text-[10px] flex-shrink-0">{report.industry}</Badge>}
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">{report?.executive_summary ?? ''}</p>
                      <p className="text-[10px] text-muted-foreground">
                        {report?.generated_at ? new Date(report.generated_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : ''}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Agent Info */}
        <Card className="mt-4" style={{ background: 'rgba(255,255,255,0.5)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.18)' }}>
          <CardContent className="p-4">
            <p className="text-xs font-medium text-muted-foreground mb-2">Powered by</p>
            <div className="flex flex-wrap gap-3">
              {[
                { name: 'Market Trend Manager', role: 'Coordinator', id: '69bbb7d2d2f7c074eaba91fb' },
                { name: 'Market Research Agent', role: 'Research', id: '69bbb7c171c2e4b7307af17c' },
                { name: 'Trend Synthesis Agent', role: 'Synthesis', id: '69bbb7c1fecd305357864e4c' }
              ].map(agent => (
                <div key={agent.id} className="flex items-center gap-2 text-xs">
                  <span className={`w-2 h-2 rounded-full ${activeAgentId === agent.id ? 'bg-primary animate-pulse' : 'bg-muted-foreground/30'}`} />
                  <span className="font-medium">{agent.name}</span>
                  <Badge variant="outline" className="text-[10px] px-1 py-0">{agent.role}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="h-8" />
      </div>
    </ScrollArea>
  )
}
