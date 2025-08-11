# Advanced Calculator Web App

A modern, feature-rich calculator web application with a clean UI and advanced functionality.

![Calculator Preview](https://via.placeholder.com/600x400/4f46e5/ffffff?text=Advanced+Calculator)

## 🚀 Features

### 🎨 Design & UI
- **Dual Themes**: Toggle between dark and light themes
- **Modern Design**: Clean, minimal interface with glassmorphism effects
- **Smooth Animations**: Button hover effects, ripple animations, and visual feedback
- **Responsive Layout**: Adapts perfectly to desktop and mobile devices

### 🧮 Calculator Functions
- **Basic Operations**: Addition, subtraction, multiplication, division
- **Advanced Operations**: Parentheses support, percentage calculations
- **Expression Display**: Real-time visualization of mathematical expressions
- **Calculation History**: Shows recent calculations above the main display
- **Result Gauge**: Visual bar indicating the magnitude of results

### ⚡ Interactive Features
- **Sound Effects**: Toggle-able button click sounds using Web Audio API
- **Keyboard Support**: Full keyboard navigation and input
- **Visual Feedback**: Highlight effects for button presses and calculations
- **Error Handling**: Friendly error messages for invalid operations
- **Settings Persistence**: Remembers theme and sound preferences

## 🛠 Technology Stack

- **HTML5**: Semantic markup and accessibility features
- **CSS3**: Modern styling with CSS Grid, Flexbox, and custom properties
- **Vanilla JavaScript**: Clean, modular ES6+ code with comprehensive error handling

## 📱 Usage

### Mouse/Touch Input
- Click buttons to input numbers and operations
- Use the theme toggle (sun/moon) to switch between light/dark modes
- Toggle sound effects with the speaker icon

### Keyboard Input
- **Numbers**: `0-9` for digits
- **Operations**: `+`, `-`, `*` (or `×`), `/` (or `÷`)
- **Functions**: 
  - `Enter` or `=` to calculate
  - `Escape` for All Clear (AC)
  - `Delete` for Clear (C)
  - `Backspace` to delete last character
  - `(` `)` for parentheses
  - `%` for percentage
  - `.` for decimal point

## 🚀 Getting Started

1. Clone this repository:
   ```bash
   git clone [repository-url]
   ```

2. Navigate to the project directory:
   ```bash
   cd calculator
   ```

3. Open `index.html` in your web browser

That's it! No build process or dependencies required.

## 📂 Project Structure

```
calculator/
├── index.html          # Main HTML file
├── style.css           # Stylesheet with theme support
├── script.js           # JavaScript functionality
├── .gitignore         # Git ignore rules
└── README.md          # This file
```

## 🎯 Key Features Explained

### Expression Evaluation
The calculator safely evaluates mathematical expressions with proper operator precedence, supporting:
- Nested parentheses: `(2 + 3) × (4 - 1)`
- Percentage calculations: `150 × 20%`
- Decimal operations: `3.14 × 2.5`

### Error Handling
- Division by zero protection
- Invalid expression detection
- Input validation and sanitization
- User-friendly error messages

### Accessibility
- ARIA labels for screen readers
- Full keyboard navigation
- High contrast theme options
- Responsive design for all devices

## 🎨 Customization

### Themes
The app includes CSS custom properties for easy theme customization:

```css
:root {
  --bg-primary: #0f0f23;
  --accent-primary: #4f46e5;
  /* ... more variables */
}
```

### Sounds
Sound effects can be toggled on/off and are generated using the Web Audio API for optimal performance.

## 🔧 Browser Support

- Chrome/Edge 88+
- Firefox 85+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](../../issues).

## 🙋‍♂️ Support

If you like this project, please give it a ⭐ on GitHub!

---

Built with ❤️ using modern web technologies
