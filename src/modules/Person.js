// src/modules/Person.js

class Person {
  constructor(name) {
    this.name = name
  }

  greet() {

    const nowDateTime = new Date()
    const timeShort = nowDateTime.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: false // Use 24-hour format
    })

    let timeOutput
    if (timeShort < '12:00') {
      timeOutput = 'Good morning'
    } else {
      timeOutput = 'Good afternoon'
    }

    console.log(`${timeOutput} ${this.name}!`)
  }
}

export { Person }