# Calculator

A modern, responsive calculator built with vanilla JavaScript featuring advanced input validation, keyboard support, and a sleek neumorphic design.

## What It Does

This calculator handles basic arithmetic operations (addition, subtraction, multiplication, division) with intelligent error detection and automatic pattern correction. It validates expressions in real-time and prevents common input mistakes before they cause errors.

## Key Features

**Smart Input Validation**  
The calculator uses regular expressions to validate mathematical expressions before evaluation. It automatically corrects patterns like `.5` to `0.5` and handles multiple consecutive operators by keeping only the last one entered.

**Full Keyboard Support**  
Every button can be triggered via keyboard shortcuts. Press 'C' to clear, Enter to calculate, or use number keys and operators directly. Visual feedback shows which button was activated.

**Automatic Decimal Formatting**  
Results with more than 3 decimal places are automatically rounded to prevent display overflow, keeping the interface clean while maintaining calculation accuracy.

**Expression History**  
Previous calculations are displayed above the main screen, letting you track what was just computed without losing context.

**Syntax Error Detection**  
Invalid expressions trigger a clear error message rather than breaking the calculator. The interface visually indicates the problem and requires correction before proceeding.

**Theme Persistence**  
Your dark/light mode preference is saved locally and restored on return visits.

## Technical Highlights

**Pattern Matching**  
Three distinct regex patterns handle different validation scenarios:
- Expression validation for complete mathematical syntax
- Operator consolidation for consecutive symbols
- Decimal point correction

**Event Handling**  
Both click and keyboard events are processed through the same logic flow. You can manually click or press keyboard key for calculator input.

**State Management**  
The calculator maintains separate display states for current input, previous calculation, and error messages, updating the UI based on validation results.

## Design Approach

The interface uses neumorphism (soft UI) with carefully tuned shadows that adapt between light and dark themes. Button states highlight when it was pressed. The design prioritizes usability - large touch targets, clear typography, and immediate visual responses to user actions.

## Usage

1. Click numbers and operators or use your keyboard
2. Press '=' or Enter to calculate
3. Press 'C' to clear everything
4. Use backspace to delete the last character
5. Toggle between light and dark themes with the circle button

Invalid expressions will show a "Syntax error" message and highlight the problem in red.

## Code Structure

```
├── index.html
├── style.css
└── script.js
```

The JavaScript is organized around three core functions that handle pattern correction, plus event listeners for user input. Helper functions manage UI state changes like button enabling/disabling and error display.

## Setup

No installation required. Just clone the repository and open `index.html` in any modern web browser.

```bash
git clone https://github.com/UmarAli57/calculator.git
cd calculator
```

## Browser Compatibility

Works on all modern browsers. Requires JavaScript enabled and support for ES6 features like template literals and arrow functions.

## Author

**Umar Ali**  
Email: umar.pwu786@gmail.com

## License

Open source - use freely for learning or personal projects.