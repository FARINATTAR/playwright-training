# QA Automation and Playwright Training

This repository contains my QA learning journey, starting from manual testing fundamentals and JavaScript practice to building Page Object Model (POM) automation frameworks with Playwright.

---

## Repository Structure

### 1. QA Notes (`qa-notes/`)

Simple reference notes covering core testing concepts:

- `testing-basics.md` - Software testing overview, manual vs automation testing
- `sdlc-and-stlc.md` - SDLC and STLC phases and key differences
- `test-cases-and-bug-lifecycle.md` - Testing types, bug lifecycle, severity vs priority, and test case format

### 2. Manual Testing (`manual-testing/orangehrm-leave/`)

Manual testing artifacts for the OrangeHRM Leave module:

- `OHRM_Leave_Excel_Farin Attar.xlsx` - Test scenarios and test cases
- `Defects/` - Defect screenshots and screen recordings (`Apply_TC03_Step06.jpeg`, `Configure_TC01_Step07.mp4`, `Configure_TC02_Step06.mp4`)

### 3. Playwright Basics (`playwright-basics/`)

Initial Playwright project setup, configuration (`playwright.config.js`), sample spec (`tests/example.spec.js`), and GitHub Actions workflow.

### 4. JavaScript Practice (`js-practice/`)

Core JavaScript programming exercises:

- Number and logic programs (`fibonacci.js`, `prime.js`, `palindrome.js`, `posi_neg.js`, `harshad.js`)
- Arrays, strings, objects, and static members (`arrayExample.js`, `string_test.js`, `practice_obj.js`, `static.js`, `staticvar.js`, `marking_system.js`)
- `assignments/` - Class and function practice (`Q1_class.js` to `Q4_class.js`, `Q5_function.js`, `Q6_function.js`)

### 5. JavaScript OOP (`js-oop/`)

Object-oriented programming and exception handling examples:

- Inheritance (`TestInheritanceGrandParent.js`, `TestInheritanceParent.js`, `TestInheritanceChild.js`)
- Method overriding and static inheritance (`TestMethod*`, `TestStatic*`)
- Abstraction, interfaces, collections, and error handling (`abstractionDemo.js`, `interfaceDemo.js`, `collectionDemo.js`, `nestedTryCatch.js`)

### 6. OrangeHRM POM (`orangehrm-pom/`)

Playwright Page Object Model framework for OrangeHRM covering Login, Admin, MyInfo, and Admin checkbox workflows:

- `tests/BaseLibrary/` - Base setup and shared helpers
- `tests/PageObject/` - Page locators
- `tests/PageActions/` - Page actions
- `tests/TestScripts/` - End-to-end test scripts
- `screenshots/` - Captured test screenshots

### 7. SauceDemo and DemoQA POM (`saucedemo-pom/`)

Playwright Page Object Model framework for SauceDemo and DemoQA:

- `tests/BaseLibrary/`, `tests/PageObjects/`, `tests/PageActions/`, `tests/TestScripts/` - SauceDemo POM
- `tests/demoqa/` - DemoQA POM modules

---

## How to Run

### Run JavaScript Files

```bash
node js-practice/fibonacci.js
node js-oop/abstractionDemo.js
```

### Run Playwright Tests

Navigate to any Playwright project folder (`playwright-basics`, `orangehrm-pom`, or `saucedemo-pom`), install dependencies, and run tests:

```bash
cd orangehrm-pom
npm install
npx playwright test
```
