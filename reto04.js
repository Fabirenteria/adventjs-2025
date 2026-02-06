function decodeSantaPin(code) {
  let pin = ''
  
  
  const blocks = code.match(/\[(.*?)\]/g) || []

  for (const block of blocks) {
  
    const content = block.slice(1, -1)

    if (content === '<') {
    
      if (pin.length > 0) {
        pin += pin.slice(-1)
      }
    } else {
     
      let number = parseInt(content[0])
      
      
      for (let i = 1; i < content.length; i++) {
        if (content[i] === '+') {
          number = number + 1
          if (number > 9) number = 0 
        } else if (content[i] === '-') {
          number = number - 1
          if (number < 0) number = 9 
        }
      }
      
      
      pin += number
    }
  }

  if (pin.length < 4) {
    return null
  }

  return pin
}