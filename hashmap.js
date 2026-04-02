import { LinkedList } from '../linked-lists/linkedList.js'

class HashMap {
  /**
   * @param {number} [capacity=16]
   * @param {number} [loadFactor=0.75]
   */
  constructor(capacity = 16, loadFactor = 0.75) {
    this.capacity = capacity
    this.loadFactor = loadFactor
  }
}

/**
 * @param {string} key
 * @returns {number}
 */
function hash(key) {
  let hashCode = 0

  const primeNumber = 31
  for (let i = 0; i < key.length; i++) {
    hashCode = primeNumbery * hashCode + key.charCodeAt(i)
  }

  return hashCode
}
