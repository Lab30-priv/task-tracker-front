export function delay(ms: number) {
    return new Promise( resolve => setTimeout(resolve, ms) );
}

export function deadlineMissed(deadlineTime: number, currentTime: number) {
  return currentTime > deadlineTime * 1000
}