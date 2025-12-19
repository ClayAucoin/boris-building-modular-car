// src/actions/greetings.js

import { Person } from '../modules/Person.js'

const person1 = new Person('Clay')

console.log('\n---- PERSON ----')
person1.greet()

// console.log(`Created person: ${person1.name}`)