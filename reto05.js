function timeUntilTakeOff(fromTime, takeOffTime) {

  function parseDate(elfTime) {
  
    const format = elfTime.replace(' NP', 'Z')
                          .replace(/\*/g, '-')
                          .replace('@', 'T')
                          .replace(/\|/g, ':')
    
    return new Date(format).getTime()
  }

  const start = parseDate(fromTime)
  const end = parseDate(takeOffTime)

  
  return Math.floor((end - start) / 1000)
}