// src/modules/Car.js

// import { Engine } from "./Engine.js"
// import { Wheel } from "./Wheel.js"

class Car {
  constructor(engine, wheels, chassis, make, model, color) {
    this.engine = engine
    this.wheels = wheels
    this.chassis = chassis
    this.make = make
    this.model = model
    this.color = color
    console.log(`Car (${this.make} ${this.model}, ${this.color}) created.`)
  }

  start() {
    console.log('start car')
    this.engine.startEngine()
  }

  stop() {
    console.log('stop car')
    this.engine.stopEngine()
  }

  drive() {
    console.log('drive car')
    this.wheels.forEach(wheel => wheel.rotate());
  }

  honk() {
    console.log(`${this.make} ${this.model}: Honked...`)
  }

  refuel() {
    console.log(`${this.make} ${this.model}: Refueling...`)
  }

  checkIntegrity() {
    console.log(`${this.make} ${this.model}: Checking structural integrity...`)
    this.chassis.provideStructure()
  }
}

export { Car }