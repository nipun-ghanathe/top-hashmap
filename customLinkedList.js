class Node {
  constructor(value = null, next = null) {
    this.value = value
    this.next = next
  }
}

class LinkedList extends Node {
  append(value) {
    if (this.value === null) {
      this.value = value
      return
    }
    let cur = this
    while (cur.next !== null) cur = cur.next
    cur.next = new Node(value)
  }

  prepend(value) {
    if (this.value !== null) this.next = new Node(this.value, this.next)
    this.value = value
  }

  size() {
    if (this.value === null) return 0
    let count = 1
    let cur = this
    while (cur.next !== null) {
      cur = cur.next
      count++
    }
    return count
  }

  head() {
    if (this.value === null) return
    return this.value
  }

  tail() {
    if (this.value === null) return
    let cur = this
    while (cur.next !== null) cur = cur.next
    return cur.value
  }

  at(index) {
    if (this.value === null) return
    let cur = this
    let i = 0
    while (i < index && cur.next !== null) {
      cur = cur.next
      i++
    }
    if (i === index) return cur.value
  }

  nodeAt(index) {
    if (this.value === null) return
    let cur = this
    let i = 0
    while (i < index && cur.next !== null) {
      cur = cur.next
      i++
    }
    if (i === index) return cur
  }

  pop() {
    if (this.value === null) return null
    const prevValue = this.value
    this.value = this.next.value
    this.next = this.next.next
    return prevValue
  }

  contains(predicate) {
    let cur = this
    while (cur !== null) {
      if (predicate(cur.value)) return true
      cur = cur.next
    }
    return false
  }

  findIndex(predicate) {
    if (this.value === null) return -1
    let i = 0
    let cur = this
    while (cur !== null) {
      if (predicate(cur.value)) return i
      cur = cur.next
      i++
    }
    return -1
  }

  toString() {
    if (this.value === null) return ''
    let cur = this
    let strOutput = ''
    while (cur !== null) {
      strOutput += `( ${cur.value} ) -> `
      cur = cur.next
    }
    strOutput += 'null'
    return strOutput
  }

  insertAt(index, ...values) {
    let node = this.nodeAt(index - 1)
    if (node === undefined)
      throw new RangeError("Index can't be below 0 or above the list's size.")
    const prevNode = node.next
    for (let value of values) {
      node.next = new Node(value)
      node = node.next
    }
    node.next = prevNode
  }

  removeAt(index) {
    let node = this.nodeAt(index - 1)
    // if (node === undefined || node.next === null)
    if (node?.next == null)
      throw new RangeError(
        "Index can't be below 0 or greater than or equal to the list's size.",
      )
    node.next = node.next.next
  }
}

export { LinkedList }
