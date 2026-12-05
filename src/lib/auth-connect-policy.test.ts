import {test} from 'node:test'
import assert from 'node:assert/strict'
import {authConnectSources} from './auth-connect-policy'

test('published policy permits the configured Cloud auth and realtime origin', () => {
  assert.deepEqual(authConnectSources('https://c--e29c234e-1091-409f-8962-be9ca7c7805f-prod.lovable.cloud'), [
    'https://c--e29c234e-1091-409f-8962-be9ca7c7805f-prod.lovable.cloud',
    'wss://c--e29c234e-1091-409f-8962-be9ca7c7805f-prod.lovable.cloud',
  ])
})
test('uses only the origin, never backend paths or queries', () => {
  assert.deepEqual(authConnectSources('https://backend.example.com/auth/v1?x=1'), ['https://backend.example.com', 'wss://backend.example.com'])
})
test('does not broaden permissions when backend configuration is unsafe or absent', () => {
  for (const value of [undefined, '', 'invalid', 'http://backend.example.com', 'https://user:password@backend.example.com']) {
    assert.deepEqual(authConnectSources(value), [])
  }
})