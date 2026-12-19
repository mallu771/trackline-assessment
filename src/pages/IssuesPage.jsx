
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AlertCircle,
  CheckCircle2,
  CircleDot,
  Clock3,
  Plus,
  Search,
  Ticket,
} from 'lucide-react'

import IssueTable from '../components/IssueTable'
import { Button, Input, Select } from '../components/ui'
import { issueApi } from '../lib/api'
import { filterAndSortIssues } from '../lib/utils'

function useDebouncedValue(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}

export default function IssuesPage() {
  const [issues, setIssues] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [priority, setPriority] = useState('all')
  const [sort, setSort] = useState('newest')
  const [updatingId, setUpdatingId] = useState(null)
  const [notice, setNotice] = useState('')

  // Pagination
  const [pageSize, setPageSize] = useState(5)
  const [page, setPage] = useState(1)

  const navigate = useNavigate()
  const debouncedSearch = useDebouncedValue(search)

  // Load issues
  const loadIssues = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      setIssues(await issueApi.getAll())
    } catch {
      setError(
        'We couldn’t load your issues. Check your connection and try again.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadIssues()
  }, [loadIssues])

  // Filter and sort issues
  const visibleIssues = useMemo(
    () =>
      filterAndSortIssues(issues, {
        search: debouncedSearch,
        status,
        priority,
        sort,
      }),
    [issues, debouncedSearch, status, priority, sort]
  )

  // Pagination calculations
  const pageCount = Math.max(
    1,
    Math.ceil(visibleIssues.length / pageSize)
  )

  const paginatedIssues = visibleIssues.slice(
    (page - 1) * pageSize,
    page * pageSize
  )

  // Reset page when filters change
  useEffect(() => {
    setPage(1)
  }, [debouncedSearch, status, priority, sort])

  // Keep page within valid range
  useEffect(() => {
    if (page > pageCount) {
      setPage(pageCount)
    }
  }, [page, pageCount])

  // Dashboard statistics
  const stats = useMemo(
    () => [
      {
        label: 'Total issues',
        value: issues.length,
        icon: Ticket,
        color: 'text-violet-600',
        bg: 'bg-violet-50',
      },
      {
        label: 'Open',
        value: issues.filter((i) => i.status === 'open').length,
        icon: CircleDot,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
      },
      {
        label: 'In progress',
        value: issues.filter((i) => i.status === 'in_progress').length,
        icon: Clock3,
        color: 'text-amber-600',
        bg: 'bg-amber-50',
      },
      {
        label: 'Completed',
        value: issues.filter((i) => i.status === 'done').length,
        icon: CheckCircle2,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
      },
    ],
    [issues]
  )

  // Update issue status
  async function handleStatusChange(issue, nextStatus) {
    const previousStatus = issue.status

    setIssues((current) =>
      current.map((item) =>
        item.id === issue.id
          ? { ...item, status: nextStatus }
          : item
      )
    )

    setUpdatingId(issue.id)
    setNotice('')

    try {
      await issueApi.update(issue.id, { status: nextStatus })
    } catch {
      setIssues((current) =>
        current.map((item) =>
          item.id === issue.id
            ? { ...item, status: previousStatus }
            : item
        )
      )

      setNotice(
        'Status update failed. The previous status has been restored.'
      )
    } finally {
      setUpdatingId(null)
    }
  }

  // Showing range
  const startItem =
    visibleIssues.length === 0
      ? 0
      : (page - 1) * pageSize + 1

  const endItem = Math.min(
    page * pageSize,
    visibleIssues.length
  )

  return (
    <div>
     {/* Page Header */}
<div className="mb-7 flex w-full min-w-0 flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

  {/* Left side: Breadcrumb and heading */}
  <div className="min-w-0 flex-1">
    <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold text-brand">
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
      TEAM WORKSPACE
      <span className="text-slate-300">/</span>
      TRACKLINE
    </div>

    <div className="flex min-w-0 items-center gap-2">
      <h2 className="text-[26px] font-bold tracking-tight text-slate-900 md:text-[30px]">
        All issues
      </h2>

      <span className="shrink-0 rounded-md bg-slate-100 px-2 py-0.5 text-[15px] font-semibold text-slate-500">
        {visibleIssues.length}
      </span>
    </div>
  </div>

  {/* Right side: Create Issue button */}
  <div className="flex w-full shrink-0 justify-start sm:w-auto sm:justify-end">
    <Button
      onClick={() => navigate('/issues/new')}
      className="w-auto shrink-0 whitespace-nowrap"
    >
      <Plus size={16} />
      Create Issue
    </Button>
  </div>

</div>
      


     
{/* Search and Filters */}
<div className="mb-3 flex w-full min-w-0 flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-soft dark:border-slate-700 dark:bg-slate-900 lg:flex-row lg:items-center">
  <div className="relative mb-3 w-full min-w-0">
    <Search
      size={16}
      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
    />

    <Input
      aria-label="Search issues by title"
      placeholder="Search issues by title..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full min-w-0 border-0 bg-slate-50 pl-9 focus:bg-white focus:ring-1"
    />
  </div>

  {/* Filters */}
  <div className="grid w-full min-w-0 grid-cols-2  lg:flex lg:justify-end">
    <Select
      aria-label="Filter by status"
      value={status}
      onChange={(e) => setStatus(e.target.value)}
      className="w-full min-w-0 max-w-full lg:w-[145px]"
    >
      <option value="all">All statuses</option>
      <option value="open">Open</option>
      <option value="in_progress">In progress</option>
      <option value="done">Done</option>
    </Select>

    <Select
      aria-label="Filter by priority"
      value={priority}
      onChange={(e) => setPriority(e.target.value)}
      className="w-full min-w-0 max-w-full lg:w-[145px]"
    >
      <option value="all">All priorities</option>
      <option value="high">High</option>
      <option value="medium">Medium</option>
      <option value="low">Low</option>
    </Select>

    <Select
      aria-label="Sort issues"
      value={sort}
      onChange={(e) => setSort(e.target.value)}
      className="col-span-2 w-full min-w-0 max-w-full lg:col-span-1 lg:w-[160px]"
    >
      <option value="newest">Newest first</option>
      <option value="oldest">Oldest first</option>
    </Select>
  </div>
</div>
      {/* Error Notice */}
      {notice && (
        <div
          role="alert"
          className="mb-3 flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700"
        >
          <AlertCircle size={15} />
          {notice}
        </div>
      )}

      {/* Issues Table */}
      {loading ? (
        <div
          role="status"
          className="rounded-xl border border-slate-200 bg-white py-20 text-center text-sm text-slate-500"
        >
          <span className="mx-auto mb-3 block h-6 w-6 animate-spin rounded-full border-2 border-slate-200 border-t-brand" />
          Loading issues...
        </div>
      ) : error ? (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-white px-6 py-16 text-center"
        >
          <AlertCircle
            className="mx-auto text-rose-500"
            size={26}
          />

          <p className="mt-3 text-sm font-semibold text-slate-800">
            Something went wrong
          </p>

          <p className="mt-1 text-xs text-slate-500">
            {error}
          </p>

          <Button className="mt-4" onClick={loadIssues}>
            Try again
          </Button>
        </div>
      ) : (
        <div className="w-full min-w-0 overflow-x-auto rounded-xl">
  <IssueTable
    issues={paginatedIssues}
    onStatusChange={handleStatusChange}
    updatingId={updatingId}
  />
</div>
      )}

      {/* Pagination Footer: LEFT and RIGHT */}
     <div className="mt-4 flex w-full min-w-0 flex-col gap-3 rounded-xl border border-slate-200 bg-white px-3 py-3 dark:border-slate-700 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
        {/* LEFT: Page navigation */}
        <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-start">
          <span className="whitespace-nowrap text-[11px] font-bold text-slate-800 dark:text-white">
            Page {page} of {pageCount}
          </span>

          <div className="flex shrink-0 gap-2">
            <Button
              size="sm"
              variant="secondary"
              disabled={page === 1}
              onClick={() =>
                setPage((p) => Math.max(1, p - 1))
              }
            >
              Previous
            </Button>

            <Button
              size="sm"
              variant="secondary"
              disabled={page >= pageCount}
              onClick={() =>
                setPage((p) => Math.min(pageCount, p + 1))
              }
            >
              Next
            </Button>
          </div>
        </div>

        {/* RIGHT: Rows per page */}
        <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end">
          <label
            htmlFor="pageSize"
            className="whitespace-nowrap text-[11px] text-slate-800 font-semibold"
          >
            Rows per page
          </label>

          <select
            id="pageSize"
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value))
              setPage(1)
            }}
            className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 outline-none focus:ring-2 focus:ring-brand dark:border-slate-600 dark:bg-slate-800 dark:text-white"
          >
            {[5, 10, 20, 40].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>

      </div>
    </div>
  )
}
