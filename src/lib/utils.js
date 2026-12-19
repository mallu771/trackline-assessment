import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) { return twMerge(clsx(inputs)) }

export function filterAndSortIssues(issues, { search = '', status = 'all', priority = 'all', sort = 'newest' } = {}) {
  const query = search.trim().toLowerCase()
  const priorityRank = { high: 3, medium: 2, low: 1 }
  return issues
    .filter((issue) => issue.title.toLowerCase().includes(query))
    .filter((issue) => status === 'all' || issue.status === status)
    .filter((issue) => priority === 'all' || issue.priority === priority)
    .sort((a, b) => {
      if (sort === 'priority') return priorityRank[b.priority] - priorityRank[a.priority]
      return sort === 'oldest'
        ? new Date(a.createdAt) - new Date(b.createdAt)
        : new Date(b.createdAt) - new Date(a.createdAt)
    })
}

export function validateIssue(values) {
  const errors = {}
  const title = values.title?.trim() ?? ''
  const description = values.description ?? ''
  if (!title) errors.title = 'Title is required.'
  else if (title.length < 5) errors.title = 'Title must be at least 5 characters.'
  else if (title.length > 80) errors.title = 'Title must be 80 characters or fewer.'
  if (description.length > 500) errors.description = 'Description must be 500 characters or fewer.'
  return errors
}
