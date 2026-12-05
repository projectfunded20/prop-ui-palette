import {test} from 'node:test'
import assert from 'node:assert/strict'
import {isValidPassword, MIN_PASSWORD_LENGTH} from './password-policy'

test('four-character passwords are accepted', () => {
  assert.equal(MIN_PASSWORD_LENGTH, 4)
  assert.equal(isValidPassword('abcd'), true)
})
test('simple numeric four-character passwords are accepted without composition requirements', () => {
  assert.equal(isValidPassword('1234'), true)
})
test('passwords shorter than four characters are rejected', () => {
  assert.equal(isValidPassword('abc'), false)
})
test('longer passwords remain accepted', () => {
  assert.equal(isValidPassword('abcdefghij'), true)
})
