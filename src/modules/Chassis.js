// src/modules/Chassis.js

class Chassis {
  constructor(type) {
    this.type = type
  }

  provideStructure() {
    console.log(`Chassis (${this.type}): Providing structural integrity`)
  }
}

export { Chassis }