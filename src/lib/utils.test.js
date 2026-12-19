import { describe, expect, it } from 'vitest'
import { filterAndSortIssues, validateIssue } from './utils'

const issues = [
  { id: 1, title: 'Login button is broken', status: 'open', priority: 'high', createdAt: '2026-11-01T00:00:00Z' },
  { id: 2, title: 'Update dashboard cards', status: 'in_progress', priority: 'medium', createdAt: '2026-11-03T00:00:00Z' },
  { id: 3, title: 'Improve mobile navigation', status: 'done', priority: 'low', createdAt: '2026-11-02T00:00:00Z' },
]

describe('issue search, filters and sorting', () => {
  it('searches issue titles case-insensitively', () => {
    expect(filterAndSortIssues(issues, { search: 'LOGIN' }).map((issue) => issue.id)).toEqual([1])
  })
  it('combines status and priority filters with search', () => {
    expect(filterAndSortIssues(issues, { search: 'dashboard', status: 'in_progress', priority: 'medium' }).map((issue) => issue.id)).toEqual([2])
    expect(filterAndSortIssues(issues, { status: 'open', priority: 'low' })).toEqual([])
  })
  it('sorts by created date and priority', () => {
    expect(filterAndSortIssues(issues, { sort: 'newest' }).map((issue) => issue.id)).toEqual([2, 3, 1])
    expect(filterAndSortIssues(issues, { sort: 'priority' }).map((issue) => issue.id)).toEqual([1, 2, 3])
  })
})

describe('issue form validation', () => {
  it('requires a title', () => expect(validateIssue({ title: '' }).title).toBe('Title is required.'))
  it('enforces the 5 to 80 character title range', () => {
    expect(validateIssue({ title: 'Hey' }).title).toMatch(/at least 5/)
    expect(validateIssue({ title: 'x'.repeat(81) }).title).toMatch(/80 characters/)
    expect(validateIssue({ title: 'Valid issue title' })).not.toHaveProperty('title')
  })
  it('allows an optional description up to 500 characters', () => {
    expect(validateIssue({ title: 'Valid title', description: '' })).toEqual({})
    expect(validateIssue({ title: 'Valid title', description: 'x'.repeat(501) }).description).toMatch(/500 characters/)
  })
})
