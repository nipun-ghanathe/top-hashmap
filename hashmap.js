import { LinkedList } from './customLinkedList.js'

class HashMap {
  /**
   * @param {number} [capacity=16]
   * @param {number} [loadFactor=0.75]
   */
  constructor(capacity = 16, loadFactor = 0.75) {
    this.capacity = capacity
    this.loadFactor = loadFactor
    this.size = 0
    this.buckets = Array.from({ length: this.capacity }, () => new LinkedList())
  }

  /**
   * @param {number} hashCode
   * @returns {number}
   */
  _getIdxFromHash(hashCode) {
    return Math.abs(hashCode) % this.capacity
  }

  _resizeAndRehash() {
    const oldBuckets = this.buckets

    this.capacity *= 2
    this.buckets = Array.from({ length: this.capacity }, () => new LinkedList())

    for (const list of oldBuckets) {
      let cur = list
      while (cur && cur.value !== null) {
        const { key, value } = cur.value

        const idx = this._getIdxFromHash(hash(key))
        this.buckets[idx].append({ key, value })

        cur = cur.next
      }
    }
  }

  /**
   * @param {string} key
   * @param {any} value
   */
  set(key, value) {
    const idx = this._getIdxFromHash(hash(key))

    const list = this.buckets[idx]
    const listIndex = list.findIndex((val) => val.key === key)

    if (listIndex !== -1) {
      list.nodeAt(listIndex).value.value = value
      return
    }

    if (this.size + 1 > this.capacity * this.loadFactor) {
      this._resizeAndRehash()
    }

    const newIdx = this._getIdxFromHash(hash(key))
    this.buckets[newIdx].append({ key, value })
    this.size++
  }

  /**
   * @param {string} key
   * @returns {any}
   */
  get(key) {
    const idx = this._getIdxFromHash(hash(key))

    const list = this.buckets[idx]
    const listIndex = list.findIndex((val) => val.key === key)

    if (listIndex === -1) return null

    return list.at(listIndex).value
  }

  /**
   * @param {string} key
   * @return {boolean}
   */
  has(key) {
    const idx = this._getIdxFromHash(hash(key))

    const list = this.buckets[idx]
    return list.contains((val) => val.key === key)
  }

  /**
   * @param {string} key
   * @returns {boolean}
   */
  remove(key) {
    const idx = this._getIdxFromHash(hash(key))

    const list = this.buckets[idx]
    const listIndex = list.findIndex((val) => val.key === key)

    if (listIndex === -1) return false

    list.removeAt(listIndex)
    this.size--
    return true
  }

  /**
   * @returns {number}
   */
  length() {
    return this.size
  }

  clear() {
    this.buckets = Array.from({ length: this.capacity }, () => new LinkedList())
    this.size = 0
  }

  /**
   * @returns {any[]}
   */
  keys() {
    return this.buckets.reduce((acc, list) => {
      let curNode = list
      while (curNode && curNode.value !== null) {
        acc.push(curNode.value.key)
        curNode = curNode.next
      }
      return acc
    }, [])
  }

  /**
   * @returns {any[]}
   */
  values() {
    return this.buckets.reduce((acc, list) => {
      let curNode = list
      while (curNode && curNode.value !== null) {
        acc.push(curNode.value.value)
        curNode = curNode.next
      }
      return acc
    }, [])
  }

  /**
   * @returns {any[][]}
   */
  entries() {
    return this.buckets.reduce((acc, list) => {
      let curNode = list
      while (curNode && curNode.value !== null) {
        acc.push([curNode.value.key, curNode.value.value])
        curNode = curNode.next
      }
      return acc
    }, [])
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
    hashCode = primeNumber * hashCode + key.charCodeAt(i)
  }

  return hashCode
}

export { HashMap }
