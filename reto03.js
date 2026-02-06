function drawGift(size, symbol) {
  if (size < 2) return ''

  const border = symbol.repeat(size)
  
  const middle = symbol + ' '.repeat(size - 2) + symbol

  const result = [border]


  for (let i = 0; i < size - 2; i++) {
    result.push(middle)
  }

 
  result.push(border)

  return result.join('\n')
}