
import { ArrowUpDown, ChevronRight, Circle } from 'lucide-react'
import { format } from 'date-fns'
import { Link } from 'react-router-dom'
import { Badge, Select } from './ui'

const priorityTone = {
  low: 'slate',
  medium: 'amber',
  high: 'red',
}

export default function IssueTable({
  issues,
  onStatusChange,
  updatingId,
}) {
  return (
    <div className="w-full min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-soft">

      {/* Desktop table header */}
      <div className="hidden md:grid md:grid-cols-[minmax(0,1.8fr)_145px_120px_150px_120px] items-center gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-3 text-[10px] font-bold uppercase tracking-[.12em] text-slate-400">
        <span>Issue</span>
        <span>Status</span>
        <span>Priority</span>
        <span>Assignee</span>
        <span>Created</span>
      </div>

      {/* Issue rows */}
      {issues.map((issue) => {
        const assignee = issue.assignee || 'Unassigned'

        return (
          <div
            key={issue.id}
            className="border-b border-slate-100 p-4 last:border-0 hover:bg-slate-50/60 md:grid md:grid-cols-[minmax(0,1.8fr)_145px_120px_150px_120px] md:items-center md:gap-3 md:px-5 md:py-4"
          >

            {/* Issue title and ID */}
            <div className="flex min-w-0 items-start justify-between gap-2">
              <div className="min-w-0">
                <Link
                  to={`/issues/${issue.id}`}
                  className="group flex min-w-0 items-center gap-1 text-[13px] font-semibold text-slate-800 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <span className="break-words">
                    {issue.title}
                  </span>
                  <ChevronRight
                    size={14}
                    className="hidden shrink-0 text-slate-300 group-hover:translate-x-0.5 group-hover:text-brand md:block"
                  />
                </Link>

                <p className="mt-1 text-[10px] text-slate-400">
                  TRK-{String(issue.id).padStart(3, '0')}
                </p>
              </div>

              {/* Mobile priority badge */}
              <div className="shrink-0 md:hidden">
                <Badge tone={priorityTone[issue.priority]}>
                  <Circle size={6} className="mr-1 fill-current" />
                  {issue.priority}
                </Badge>
              </div>
            </div>

            {/* Status */}
         
{/* Status */}
<div className="mt-3 grid min-w-0 grid-cols-[1fr_minmax(0,140px)] items-center gap-2 md:mt-0 md:flex">
  <span className="text-[11px] font-medium text-slate-400 md:hidden">
    Status
  </span>

  <div className="min-w-0 w-full md:w-[132px]">
    <Select
      aria-label={`Change status for ${issue.title}`}
      value={issue.status}
      disabled={updatingId === issue.id}
      onChange={(e) =>
        onStatusChange(issue, e.target.value)
      }
      className="block h-8 w-full min-w-0 max-w-full border border-slate-200 bg-white px-2 text-xs font-semibold md:border-0 md:bg-transparent"
    >
      <option value="open">Open</option>
      <option value="in_progress">In progress</option>
      <option value="done">Completed</option>
    </Select>
  </div>
</div>


            {/* Desktop priority */}
            <div className="hidden md:block">
              <Badge tone={priorityTone[issue.priority]}>
                <Circle size={6} className="mr-1.5 fill-current" />
                {issue.priority}
              </Badge>
            </div>

            {/* Assignee */}
            <div className="mt-3 flex min-w-0 items-center justify-between gap-2 md:mt-0 md:justify-start">
              <span className="text-[11px] font-medium text-slate-400 md:hidden">
                Assignee
              </span>

              <div className="flex min-w-0 items-center gap-2">
                <div className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-violet-100 text-[9px] font-bold text-violet-700">
                  {assignee === 'Unassigned'
                    ? '?'
                    : assignee
                        .split(' ')
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join('')
                        .toUpperCase()}
                </div>

                <span className="truncate text-xs font-medium text-slate-600">
                  {assignee}
                </span>
              </div>
            </div>

            {/* Created date */}
            <div className="mt-3 flex items-center justify-between gap-2 text-xs text-slate-500 md:mt-0 md:block">
              <span className="text-[11px] font-medium text-slate-400 md:hidden">
                Created
              </span>

              <span>
                {issue.createdAt &&
                  format(new Date(issue.createdAt), 'MMM d, yyyy')}
              </span>
            </div>
          </div>
        )
      })}

      {/* Empty state */}
      {issues.length === 0 && (
        <div className="px-6 py-16 text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-400">
            <ArrowUpDown size={20} />
          </div>

          <h3 className="mt-4 text-sm font-semibold text-slate-800">
            No issues found
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Try adjusting your search or filters.
          </p>
        </div>
      )}
    </div>
  )
}
