import { afterEach, describe, expect, it, vi } from 'vitest'
import { issueApi } from './api'

describe('issue API failures', () => {
  afterEach(() => vi.unstubAllGlobals())
  it('rejects when the mock API responds with an error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }))
    await expect(issueApi.getAll()).rejects.toThrow('Request failed (500)')
  })
})
