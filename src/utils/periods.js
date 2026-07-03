export function getPeriodBounds(type, date = new Date()) {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  const iso = (dt) => dt.toISOString().slice(0, 10)

  if (type === 'daily') {
    const day = iso(d)
    return { start: day, end: day }
  }

  if (type === 'weekly') {
    const day = d.getDay()
    const diff = day === 0 ? -6 : 1 - day
    const start = new Date(d)
    start.setDate(d.getDate() + diff)
    const end = new Date(start)
    end.setDate(start.getDate() + 6)
    return { start: iso(start), end: iso(end) }
  }

  if (type === 'monthly') {
    const start = new Date(d.getFullYear(), d.getMonth(), 1)
    const end = new Date(d.getFullYear(), d.getMonth() + 1, 0)
    return { start: iso(start), end: iso(end) }
  }

  const day = iso(d)
  return { start: day, end: day }
}
