import { useEffect, useState } from 'react'
import { ArrowLeft, LoaderCircle, Save } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Button, FieldError, Input, Select } from '../components/ui'
import { issueApi } from '../lib/api'
import { validateIssue } from '../lib/utils'

const emptyIssue = { title: '', description: '', status: 'open', priority: 'medium', assignee: 'Mallikarjun' }

export default function IssueFormPage() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const [values, setValues] = useState(emptyIssue)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [pageError, setPageError] = useState('')

  useEffect(() => {
    if (!isEdit) return
    issueApi.getById(id).then((issue) => setValues({ ...emptyIssue, ...issue })).catch(() => setPageError('Unable to load this issue. It may have been removed.')).finally(() => setLoading(false))
  }, [id, isEdit])

  function update(field, value) { setValues((current) => ({ ...current, [field]: value })); setErrors((current) => ({ ...current, [field]: '' })) }
  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateIssue(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    setSaving(true); setPageError('')
    try {
      const savedIssue = isEdit
        ? await issueApi.update(id, { ...values, title: values.title.trim() })
        : await issueApi.create({ ...values, title: values.title.trim(), createdAt: new Date().toISOString() })
      window.dispatchEvent(new CustomEvent('trackline:notification', {
        detail: {
          title: isEdit ? 'Issue updated' : 'New issue created',
          message: `“${values.title.trim()}” ${isEdit ? 'was updated' : 'was added'} successfully.`,
          issueId: savedIssue?.id ?? id,
          type: isEdit ? 'issue-updated' : 'issue-created',
        },
      }))
      navigate(isEdit ? `/issues/${id}` : '/issues', { replace: true })
    } catch { setPageError('Your changes could not be saved. Please try again.') }
    finally { setSaving(false) }
  }

  if (loading) return <p role="status" className="py-20 text-center text-sm text-slate-500">Loading issue...</p>
  return <div className="mx-auto max-w-3xl"><Link to={isEdit ? `/issues/${id}` : '/issues'} className="mb-6 inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-brand"><ArrowLeft size={15}/> Back to {isEdit ? 'issue' : 'issues'}</Link><div className="mb-6"><p className="text-[10px] font-bold uppercase tracking-[.15em] text-brand">{isEdit ? 'Update issue' : 'New issue'}</p><h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{isEdit ? 'Edit issue' : 'Create an issue'}</h1><p className="mt-1 text-sm text-slate-500">{isEdit ? 'Make changes to the issue details below.' : 'Add the details so your team knows what needs attention.'}</p></div>
    <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-8"><div className="space-y-6"><div><label htmlFor="title" className="mb-2 block text-xs font-semibold text-slate-700">Issue title <span className="text-rose-500">*</span></label><Input id="title" autoFocus placeholder="e.g. Fix navigation on mobile devices" value={values.title} onChange={(e) => update('title', e.target.value)} aria-invalid={Boolean(errors.title)} aria-describedby={errors.title ? 'title-error' : 'title-hint'} maxLength={80}/><div className="mt-1.5 flex justify-between"><FieldError><span id="title-error">{errors.title}</span></FieldError><span id="title-hint" className="text-[10px] text-slate-400">{values.title.length}/80 characters (min. 5)</span></div></div>
      <div><label htmlFor="description" className="mb-2 block text-xs font-semibold text-slate-700">Description <span className="font-normal text-slate-400">(optional)</span></label><textarea id="description" rows="5" maxLength={500} placeholder="Add context, steps to reproduce, or expected behaviour..." value={values.description} onChange={(e) => update('description', e.target.value)} aria-invalid={Boolean(errors.description)} aria-describedby={errors.description ? 'description-error' : 'description-hint'} className="w-full resize-y rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-brand/15"/><div className="mt-1.5 flex justify-between"><FieldError><span id="description-error">{errors.description}</span></FieldError><span id="description-hint" className="text-[10px] text-slate-400">{values.description.length}/500 characters</span></div></div>
      <div className="grid gap-5 sm:grid-cols-2"><div><label htmlFor="status" className="mb-2 block text-xs font-semibold text-slate-700">Status</label><Select id="status" value={values.status} onChange={(e) => update('status', e.target.value)} className="w-full"><option value="open">Open</option><option value="in_progress">In progress</option><option value="done">Done</option></Select></div><div><label htmlFor="priority" className="mb-2 block text-xs font-semibold text-slate-700">Priority</label><Select id="priority" value={values.priority} onChange={(e) => update('priority', e.target.value)} className="w-full"><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></Select></div></div>
      <div><label htmlFor="assignee" className="mb-2 block text-xs font-semibold text-slate-700">Assignee</label><Select id="assignee" value={values.assignee} onChange={(e) => update('assignee', e.target.value)} className="w-full sm:max-w-sm"><option>Mallikarjun</option><option>Priya Nair</option><option>Arjun Mehta</option><option>Sneha Rao</option><option>Rahul Sharma</option><option>Unassigned</option></Select></div></div>
      {pageError && <p role="alert" className="mt-5 rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">{pageError}</p>}
      <div className="mt-8 flex flex-col-reverse justify-end gap-2 border-t border-slate-100 pt-5 sm:flex-row"><Button type="button" variant="secondary" onClick={() => navigate(-1)}>Cancel</Button><Button type="submit" disabled={saving}>{saving ? <LoaderCircle size={15} className="animate-spin"/> : <Save size={15}/>} {saving ? 'Saving...' : isEdit ? 'Save changes' : 'Create issue'}</Button></div>
    </form></div>
}
