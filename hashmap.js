import { LinkedList } from '../linked-lists/linkedList.js'

class HashMap {
  /**
   * @param {number} [capacity=16]
   * @param {number} [loadFactor=0.75]
   */
  constructor(capacity = 16, loadFactor = 0.75) {
    this.capacity = capacity
    this.loadFactor = loadFactor
    this.buckets = Array.from({ length: this.capacity }, () => new LinkedList())
  }

  /**
   * @param {string} key
   * @param {any} value
   */
  set(key, value) {
    const hashCode = hash(key)
    const idx = hashCode % this.capacity

    this.buckets[idx].append(value)
  }

  /**
   * @param {string} key
   */
  get(key) {
    const hashCode = hash(key)
    const idx = hashCode % this.capacity

    const list = this.buckets[idx]
    const listIndex = list.findIndex(key)

    if (listIndex === -1) return null

    return list.at(listIndex)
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
