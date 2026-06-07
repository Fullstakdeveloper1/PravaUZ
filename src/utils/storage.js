const timers = new Map()

export function saveStateDebounced(key, value, delay = 500) {
  if (timers.has(key)) clearTimeout(timers.get(key))
  const t = setTimeout(() => {
    try {
      window.localStorage.setItem(key, value)
    } catch (e) {
      // ignore
    }
    timers.delete(key)
  }, delay)
  timers.set(key, t)
}

export function loadState(key) {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}
