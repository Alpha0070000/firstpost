import { describe, expect, it } from 'vitest'
import { CloudTimeoutError, backendConfig, classifyAuthError, withTimeout } from './api'

describe('backendConfig', () => {
  it('returns null when either value is missing', () => {
    expect(backendConfig({})).toBeNull()
    expect(backendConfig({ AMPLIFY_BACKEND_URL: 'https://x.example' })).toBeNull()
    expect(backendConfig({ AMPLIFY_BACKEND_PUBLISHABLE_KEY: 'k' })).toBeNull()
    expect(backendConfig({ AMPLIFY_BACKEND_URL: '  ', AMPLIFY_BACKEND_PUBLISHABLE_KEY: 'k' })).toBeNull()
  })

  it('returns the pair when both are present', () => {
    expect(backendConfig({ AMPLIFY_BACKEND_URL: 'https://backend.example', AMPLIFY_BACKEND_PUBLISHABLE_KEY: 'pk' })).toEqual({
      url: 'https://backend.example',
      key: 'pk',
    })
  })
})

describe('classifyAuthError', () => {
  it('maps common auth error codes to UI kinds', () => {
    expect(classifyAuthError({ code: 'USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL', status: 422 })).toBe('exists')
    expect(classifyAuthError({ code: 'INVALID_EMAIL_OR_PASSWORD', status: 401 })).toBe('invalid')
    expect(classifyAuthError({ code: 'PASSWORD_TOO_SHORT', status: 400 })).toBe('short')
    expect(classifyAuthError({ code: 'INVALID_EMAIL', status: 400 })).toBe('invalid-email')
    expect(classifyAuthError({ status: 0, message: 'Failed to fetch' })).toBe('offline')
    expect(classifyAuthError({ code: 'SOMETHING_ELSE', status: 500 })).toBe('generic')
    expect(classifyAuthError(undefined)).toBe('generic')
  })
})

describe('withTimeout', () => {
  it('resolves a fast thenable', async () => {
    await expect(withTimeout(Promise.resolve(42), 500)).resolves.toBe(42)
  })

  it('rejects with CloudTimeoutError when the request hangs', async () => {
    const never = new Promise<number>(() => {})
    await expect(withTimeout(never, 20)).rejects.toBeInstanceOf(CloudTimeoutError)
  })
})
