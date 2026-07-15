import { expect, afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'
import * as matchers from '@testing-library/jest-dom/matchers'

// Extends Vitest's expect with React Testing Library assertions
expect.extend(matchers)

// Clean up DOM tree nodes after every single test run
afterEach(() => {
  cleanup()
})