// bun test src/problems/09-deep-equals/test/deep-equals.test.ts

import { detectType } from '@course/utils'

function arePathsEqual(path1: string[], path2: string[]) {
  if (path1.length !== path2.length) {
    return false
  }

  for (let i = 0; i < path1.length; i++) {
    if (path1[i] !== path2[i]) {
      return false
    }
  }

  return true
}

export function deepEquals(
  a: any,
  b: any,
  cacheA = new Map<any, Set<any>>(),
  cacheB = new Map<any, Set<any>>(),
): boolean {
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) {
    return a === b
  }

  const setA = cacheA.has(a) ? cacheA.get(a)! : new Set<any>()
  const setB = cacheB.has(b) ? cacheB.get(b)! : new Set<any>()

  cacheA.set(a, setA)
  cacheB.set(b, setB)

  if (setA?.has(b) && setB?.has(a)) {
    return true
  }

  //   cache.set(a, currentPath)
  //   cache.set(b, currentPath)

  if (a === b) {
    setA.add(b)
    setB.add(a)
    return true
  }
  const aKeys = Object.keys(a)
  const bKeys = Object.keys(b)

  if (aKeys.length !== bKeys.length) {
    return false
  }

  const aKeysSet = new Set(Object.keys(a))

  for (const bKey of bKeys) {
    if (!aKeysSet.has(bKey)) {
      return false
    }

    currentPath.push(bKey)

    result &&= deepEquals(a[bKey], b[bKey], cache)

    currentPath.pop()
  }

  return true
}

// --- Examples ---
// Uncomment to test your implementation:

// console.log(deepEquals(1, 1))                          // Expected: true
// console.log(deepEquals('hello', 'hello'))               // Expected: true
// console.log(deepEquals(null, undefined))                // Expected: false
// console.log(deepEquals([1, 2, 3], [1, 2, 3]))          // Expected: true
// console.log(deepEquals({ a: 1, b: 2 }, { b: 2, a: 1 })) // Expected: true
// console.log(deepEquals({ a: 1 }, { a: 2 }))            // Expected: false

// const a: any = { value: 1 }; a.self = a
// const b: any = { value: 1 }; b.self = b
// console.log(deepEquals(a, b))                           // Expected: true (circular)
