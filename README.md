# Learn JavaScript Classes (Modular Car)

A small learning project that practices **JavaScript classes**, **ES modules**, and **composition** by assembling a `Car` from separate parts (`Engine`, `Wheel`, `Chassis`). It also includes a simple `Person` class that prints a time-based greeting.

---

## Table of Contents

- [Overview](#overview)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
  - [Actions](#actions)
  - [Modules](#modules)
- [Setup and Run](#setup-and-run)
- [Configuration](#configuration)
- [Notes and Limitations](#notes-and-limitations)

---

## Overview

The code is organized into:

- **Modules** in `src/modules/` that define small, single-purpose classes:

  - `Car` composes other objects (engine, wheels, chassis) and exposes actions like `start()`, `drive()`, and `checkIntegrity()`.
  - `Engine`, `Wheel`, and `Chassis` each provide a small behavior used by `Car`.
  - `Person` prints “Good morning” or “Good afternoon” based on the current time.
  - `GetDate` demonstrates multiple date/time formatting outputs.

- **Actions** in `src/actions/` that _use_ those modules:
  - `greetings.js` creates a `Person('Clay')` and calls `greet()`.
  - `car-1.js` builds a car by creating an `Engine`, four `Wheel`s, and a `Chassis`, then passes them into `new Car(...)` and calls several methods.

The main entry point inside `src/` is `src/index.js`, which imports both action scripts so they run.

---

## Project Structure

```
.
├── app.js
├── index.js
└── src
    ├── index.js
    ├── actions
    │   ├── car-1.js
    │   └── greetings.js
    └── modules
        ├── Car.js
        ├── Chassis.js
        ├── Engine.js
        ├── GetDate.js
        ├── Person.js
        └── Wheel.js
```

> Note: `app.js` and the root-level `index.js` exist in the provided file listing, but their contents were not included in the snippet provided to ChatGPT. Everything described below is based on the visible `src/` code.

---

## How It Works

### Actions

#### `src/index.js`

Runs the project by importing action scripts:

- `./actions/greetings.js`
- `./actions/car-1.js`

Because these files execute code at the top-level (not just exports), importing them triggers their behavior immediately.

#### `src/actions/greetings.js`

- Imports `Person` from `../modules/Person.js`
- Creates a `Person('Clay')`
- Calls `greet()`, which prints a greeting based on current time.

#### `src/actions/car-1.js`

- Imports `Car`, `Chassis`, `Engine`, and `Wheel`
- Creates:
  - `const myEngine = new Engine()`
  - `const myWheels = [new Wheel(), new Wheel(), new Wheel(), new Wheel()]`
  - `const myChassis = new Chassis('Mongoose')`
- Assembles a car:

  ```js
  const myCar = new Car(
    myEngine,
    myWheels,
    myChassis,
    "Tesla",
    "Model 3",
    "Red"
  )
  ```

- Calls a set of methods to test behavior:

  - `start()` → starts the engine
  - `drive()` → rotates each wheel
  - `checkIntegrity()` → asks the chassis to provide structure
  - `honk()`, `refuel()`, `stop()`

---

### Modules

#### `src/modules/Car.js`

`Car` is the “composition” example in this project.

Constructor signature:

```js
constructor(engine, wheels, chassis, make, model, color)
```

It stores each piece on the instance and logs when the car is created:

- `engine.startEngine()` is called inside `car.start()`
- `engine.stopEngine()` is called inside `car.stop()`
- `wheels.forEach(wheel => wheel.rotate())` is called inside `car.drive()`
- `chassis.provideStructure()` is called inside `car.checkIntegrity()`

#### `src/modules/Engine.js`

- Logs `"engine constructor"` when created
- `startEngine()` logs `"startEngine"`
- `stopEngine()` logs `"stopEngine"`

#### `src/modules/Wheel.js`

- Logs `"wheel constructor"` when created
- `rotate()` logs `"rotate"`

#### `src/modules/Chassis.js`

- Stores a `type` in the constructor
- `provideStructure()` logs a message including the chassis type

#### `src/modules/Person.js`

- Stores a `name`
- `greet()`:
  - gets the current time formatted as `HH:MM` (24-hour)
  - prints “Good morning” if before `12:00`, otherwise “Good afternoon”
  - prints the greeting plus the person’s name

#### `src/modules/GetDate.js`

A standalone utility-style class that logs multiple date/time formats, including:

- UTC date in `YYYY-MM-DD` via `toISOString().split('T')[0]`
- 24-hour time (`HH:MM`)
- a long, friendly date string (weekday + month + day + year)
- the year via `getFullYear()`

This module is not imported by the current `src/index.js` flow, but it’s available to be used.

---

## Setup and Run

### 1) Requirements

- **Node.js** capable of running ES Modules (modern Node versions are fine).
- Your runtime must support `import ... from ...` with `.js` files.

### 2) Run from the project root

If your project is set up for ES modules (for example, a `package.json` with `"type": "module"`), you can run:

```bash
node src/index.js
```

### If you get “Cannot use import statement outside a module”

That means Node is treating the files as CommonJS. Common fixes:

- Add a `package.json` with:

  ```json
  { "type": "module" }
  ```

- OR rename module files to `.mjs` (not necessary if you use `"type": "module"`)

---

## Configuration

No environment variables or config files are used by the `src/` code shown.

---

## Notes and Limitations

- **No validation on inputs**: `Car` assumes it receives an engine with `startEngine/stopEngine`, wheels with `rotate()`, and a chassis with `provideStructure()`.
- **Console output is the “UI”**: everything is demonstrated via `console.log()` statements.
- **`GetDate` isn’t wired in**: `GetDate.js` is currently unused by `src/index.js`.
- **Root files not described**: `app.js` and root `index.js` exist in the listing but weren’t included in the visible code snippet, so this README focuses on `src/`.
