function findGiftPath(workshop, gift) {
 
  for (const key in workshop) {
    const current = workshop[key];

   
    if (current === gift) {
      return [key];
    }

    
    if (typeof current === 'object' && current !== null) {
      
      const path = findGiftPath(current, gift);
      
      
      if (path.length > 0) {
        return [key].concat(path);
      }
    }
  }

  
  return [];
}
