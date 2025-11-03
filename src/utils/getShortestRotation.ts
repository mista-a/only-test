const getShortestRotation = (current: number, target: number): number => {
  let diff = target - current

  diff = (((diff % 360) + 540) % 360) - 180
  if (diff === -180) diff = 180

  return current + diff
}

export default getShortestRotation
