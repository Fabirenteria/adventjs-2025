  function maxDepth (s) {
    let max = 0
    let currentDepth = 0

  
    for (const char of s) {
      if (char ==='[') {
        currentDepth++
        if (currentDepth > max) max = currentDepth
      } else if (char === ']') {
        currentDepth--
        if (currentDepth < 0) return -1
      }
    }
    return currentDepth === 0 ? max : -1
  }