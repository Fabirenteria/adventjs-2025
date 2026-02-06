function drawTree(height, ornament, frequency) {
  const tree = []
  let position = 0

 
  for (let i = 0; i < height; i++) {
    
    const padding = ' '.repeat(height - i - 1)
    
    
    const width = 2 * i + 1
    
    let row = ''
    
    
    for (let j = 0; j < width; j++) {
      position++ 
      
    
      if (position % frequency === 0) {
        row += ornament
      } else {
        row += '*'
      }
    }
    
    tree.push(padding + row)
  }

 
  const trunk = ' '.repeat(height - 1) + '#'
  tree.push(trunk)

  return tree.join('\n')
}