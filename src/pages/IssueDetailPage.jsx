import { useEffect, useState } from 'react'
import { ArrowLeft, CalendarDays, Pencil, UserRound } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { format } from 'date-fns'
import { Badge, Button } from '../components/ui'
import { issueApi } from '../lib/api'

const statusTone = { open: 'blue', in_progress: 'amber', done: 'green' }
const priorityTone = { low: 'slate', medium: 'amber', high: 'red' }
const statusLabel = { open: 'Open', in_progress: 'In progress', done: 'Done' }

export default function IssueDetailPage() {
  const { id } = useParams()
  const [issue, setIssue] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => { issueApi.getById(id).then(setIssue).catch(() => setError('This issue could not be found.')).finally(() => setLoading(false)) }, [id])
  if (loading) return <p role="status" className="py-20 text-center text-sm text-slate-500">Loading issue...</p>
  if (error) return <div className="py-16 text-center"><p className="text-sm font-semibold">{error}</p><Link to="/issues" className="mt-3 inline-block text-xs font-semibold text-brand">Back to issues</Link></div>
  return <div className="mx-auto max-w-3xl"><Link to="/issues" className="mb-6 inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-brand"><ArrowLeft size={15}/> All issues</Link><div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft sm:p-9"><div className="flex flex-wrap items-center justify-between gap-3"><span className="text-[10px] font-bold uppercase tracking-[.15em] text-slate-400">TRK-{String(issue.id).padStart(3, '0')}</span><Link to={`/issues/${id}/edit`}><Button variant="secondary" size="sm"><Pencil size={14}/> Edit issue</Button></Link></div><h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">{issue.title}</h1><p className="mt-5 whitespace-pre-wrap text-sm leading-7 text-slate-600">{issue.description || 'No description has been added.'}</p><div className="my-7 h-px bg-slate-100"/><div className="grid gap-5 sm:grid-cols-2"><div><p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Status</p><Badge tone={statusTone[issue.status]}>{statusLabel[issue.status]}</Badge></div><div><p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Priority</p><Badge tone={priorityTone[issue.priority]}>{issue.priority}</Badge></div><div><p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Assignee</p><div className="flex items-center gap-2 text-xs font-medium text-slate-700"><UserRound size={15} className="text-slate-400"/>{issue.assignee}</div></div><div><p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Created</p><div className="flex items-center gap-2 text-xs font-medium text-slate-700"><CalendarDays size={15} className="text-slate-400"/>{format(new Date(issue.createdAt), 'MMMM d, yyyy · h:mm a')}</div></div></div></div></div>
}
