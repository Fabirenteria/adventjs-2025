function matchGloves(gloves) {
  const pairs = []
  const counts = {}

  for (const glove of gloves) {
    const color = glove.color
    const hand = glove.hand

    
    const oppositeHand = hand === 'L' ? 'R' : 'L'

    
    if (counts[color] && counts[color][oppositeHand] > 0) {
       
      pairs.push(color)
      counts[color][oppositeHand]-- 
    } else {
  
      if (!counts[color]) {
        counts[color] = { L: 0, R: 0 } 
      }
      counts[color][hand]++
    }
  }

  return pairs
}