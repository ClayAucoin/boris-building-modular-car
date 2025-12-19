// arc/actions/car-1.js

import { Car } from '../modules/Car.js'
import { Chassis } from '../modules/Chassis.js'
import { Engine } from '../modules/Engine.js';
import { Wheel } from '../modules/Wheel.js';

console.log('')

const myEngine = new Engine()
const myWheels = [new Wheel(), new Wheel(), new Wheel(), new Wheel()]
const myChassis = new Chassis('Mongoose')

console.log('\n---- Assembling Car ---')
const myCar = new Car(myEngine, myWheels, myChassis, 'Tesla', 'Model 3', 'Red')

console.log('\n--- Testing Car Actions ---')
myCar.start()
myCar.drive()
myCar.checkIntegrity()
myCar.honk()
myCar.refuel()
myCar.stop()
