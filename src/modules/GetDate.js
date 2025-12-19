// src/modules/GetDate.js

class GetDate {

  getDate() {
    const nowDateTime = new Date()

    // date output: 2025-12-18
    const todayUTC = nowDateTime.toISOString().split('T')[0]
    console.log(`todayUTC: ${todayUTC}`)

    // time output: 23:06
    const timeShort = nowDateTime.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: false // Use 24-hour format
    })
    console.log(`timeShort: ${timeShort}`)

    const timeDate = nowDateTime.toLocaleDateString('en-US', {
      weekday: 'long',    // long, short, narrow
      year: 'numeric',    // 2-digit, numeric
      month: 'long',      // "2-digit", "long", "narrow", "numeric", "short"
      day: '2-digit',     // 2-digit, numeric
    })
    console.log(`date string: ${timeDate}`)

    const d = new Date()
    console.log(`getFullYear: ${d.getFullYear()}`)  // year output: 2025

  }
}

export { GetDate }