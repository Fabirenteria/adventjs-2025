function manufactureGifts(giftsToProduce) {
  const result = []
  
  for(const gift of giftsToProduce) {
    if (gift.quantity > 0){
      for (let i = 0; i < gift.quantity; i++) {
        result.push(gift.toy)
      }
    }
  }
  // Code here
  return result
}