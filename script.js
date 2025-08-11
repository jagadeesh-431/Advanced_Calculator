/**
 * Advanced Calculator with Enhanced Features
 * Features: Theme toggle, sound effects, expression evaluation, parentheses support,
 * calculation history, result gauge, error handling, and responsive design
 */

class AdvancedCalculator {
  constructor() {
    // DOM elements
    this.display = document.getElementById('display');
    this.expression = document.getElementById('expression');
    this.history = document.getElementById('history');
    this.gaugeBar = document.getElementById('gaugeBar');
    this.themeToggle = document.getElementById('themeToggle');
    this.soundToggle = document.getElementById('soundToggle');
    this.buttonsContainer = document.querySelector('.buttons');

    // Calculator state
    this.currentInput = '0';
    this.currentExpression = '';
    this.calculationHistory = [];
    this.lastResult = 0;
    this.isNewCalculation = true;
    this.soundEnabled = true;
    this.isDarkTheme = true;

    // Initialize calculator
    this.init();
  }

  /**
   * Initialize the calculator with event listeners and settings
   */
  init() {
    this.setupEventListeners();
    this.updateDisplay();
    this.loadSettings();
  }

  /**
   * Set up all event listeners
   */
  setupEventListeners() {
    // Button clicks
    this.buttonsContainer.addEventListener('click', (e) => this.handleButtonClick(e));
    
    // Keyboard support
    document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    
    // Theme toggle
    this.themeToggle.addEventListener('click', () => this.toggleTheme());
    
    // Sound toggle
    this.soundToggle.addEventListener('click', () => this.toggleSound());
    
    // Prevent context menu on buttons for mobile
    this.buttonsContainer.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  /**
   * Handle button clicks
   */
  handleButtonClick(e) {
    if (!e.target.classList.contains('btn')) return;
    
    const action = e.target.getAttribute('data-action');
    this.playSound();
    this.processAction(action);
  }

  /**
   * Handle keyboard input
   */
  handleKeyboard(e) {
    const keyMap = {
      '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
      '5': '5', '6': '6', '7': '7', '8': '8', '9': '9',
      '+': 'add', '-': 'subtract', '*': 'multiply', '/': 'divide',
      'Enter': 'equals', '=': 'equals', 'Escape': 'all-clear',
      'Delete': 'clear', 'Backspace': 'backspace', '.': 'decimal',
      '(': 'open-paren', ')': 'close-paren', '%': 'percentage'
    };

    const action = keyMap[e.key];
    if (action) {
      e.preventDefault();
      this.highlightButton(action);
      this.playSound();
      this.processAction(action);
    }
  }

  /**
   * Highlight button on keyboard press
   */
  highlightButton(action) {
    const button = document.querySelector(`[data-action="${action}"]`);
    if (button) {
      button.classList.add('success');
      setTimeout(() => button.classList.remove('success'), 200);
    }
  }

  /**
   * Process calculator actions
   */
  processAction(action) {
    try {
      if (this.isNumber(action)) {
        this.inputDigit(action);
      } else {
        switch (action) {
          case 'decimal':
            this.inputDecimal();
            break;
          case 'add':
          case 'subtract':
          case 'multiply':
          case 'divide':
            this.inputOperator(this.getOperatorSymbol(action));
            break;
          case 'open-paren':
            this.inputOperator('(');
            break;
          case 'close-paren':
            this.inputOperator(')');
            break;
          case 'percentage':
            this.calculatePercentage();
            break;
          case 'equals':
            this.calculate();
            break;
          case 'clear':
            this.clear();
            break;
          case 'all-clear':
            this.allClear();
            break;
          case 'backspace':
            this.backspace();
            break;
        }
      }
      this.updateDisplay();
      this.updateGauge();
    } catch (error) {
      this.showError('Invalid operation');
    }
  }

  /**
   * Check if action is a number
   */
  isNumber(action) {
    return /^\d$/.test(action);
  }

  /**
   * Get operator symbol for display
   */
  getOperatorSymbol(action) {
    const symbols = {
      'add': '+',
      'subtract': '-',
      'multiply': '×',
      'divide': '÷'
    };
    return symbols[action] || action;
  }

  /**
   * Input a digit
   */
  inputDigit(digit) {
    if (this.isNewCalculation) {
      this.currentInput = digit;
      this.currentExpression = digit;
      this.isNewCalculation = false;
    } else {
      // Check if we just entered an operator and need to start a new number
      const lastChar = this.currentExpression.slice(-1);
      if (this.isOperator(lastChar) && lastChar !== ')') {
        this.currentInput = digit;
        this.currentExpression += digit;
      } else {
        if (this.currentInput === '0' && digit !== '0') {
          this.currentInput = digit;
          // Replace the last character if it's a standalone zero
          if (this.currentExpression === '0') {
            this.currentExpression = digit;
          } else {
            this.currentExpression = this.currentExpression.slice(0, -1) + digit;
          }
        } else {
          this.currentInput += digit;
          this.currentExpression += digit;
        }
      }
    }
  }

  /**
   * Input decimal point
   */
  inputDecimal() {
    if (this.isNewCalculation) {
      this.currentInput = '0.';
      this.currentExpression = '0.';
      this.isNewCalculation = false;
    } else {
      // Check if we just entered an operator and need to start a new number
      const lastChar = this.currentExpression.slice(-1);
      if (this.isOperator(lastChar) && lastChar !== ')') {
        this.currentInput = '0.';
        this.currentExpression += '0.';
      } else if (!this.currentInput.includes('.')) {
        this.currentInput += '.';
        this.currentExpression += '.';
      }
    }
  }

  /**
   * Input operator
   */
  inputOperator(operator) {
    if (this.isNewCalculation && operator !== '(') {
      this.currentExpression = this.lastResult.toString() + operator;
      this.isNewCalculation = false;
    } else {
      // Handle operator replacement - don't replace if last char is closing paren
      const lastChar = this.currentExpression.slice(-1);
      if (this.isOperator(lastChar) && this.isOperator(operator) && 
          operator !== '(' && operator !== ')' && lastChar !== ')') {
        this.currentExpression = this.currentExpression.slice(0, -1) + operator;
      } else {
        this.currentExpression += operator;
      }
    }
    
    // Reset current input for next number entry
    if (operator !== '(' && operator !== ')') {
      this.currentInput = '0';
    }
    this.highlightMatchingParentheses();
  }

  /**
   * Check if character is an operator
   */
  isOperator(char) {
    return ['+', '-', '×', '÷', '(', ')'].includes(char);
  }

  /**
   * Calculate percentage
   */
  calculatePercentage() {
    try {
      const value = parseFloat(this.currentInput);
      if (isNaN(value)) {
        throw new Error('Invalid number for percentage');
      }
      const percentageValue = value / 100;
      this.currentInput = percentageValue.toString();
      
      // Replace the last number in the expression with the percentage value
      const expression = this.currentExpression;
      const lastNumberMatch = expression.match(/[\d.]+$/);
      if (lastNumberMatch) {
        this.currentExpression = expression.slice(0, lastNumberMatch.index) + percentageValue.toString();
      } else {
        this.currentExpression += percentageValue.toString();
      }
    } catch (error) {
      this.showError('Invalid percentage operation');
    }
  }

  /**
   * Perform calculation
   */
  calculate() {
    if (!this.currentExpression || this.currentExpression.trim() === '') {
      return;
    }

    try {
      // Replace display symbols with JavaScript operators
      let expression = this.currentExpression
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/π/g, Math.PI.toString())
        .replace(/e/g, Math.E.toString());

      // Validate parentheses
      if (!this.validateParentheses(expression)) {
        throw new Error('Mismatched parentheses');
      }

      // Evaluate expression safely
      const result = this.evaluateExpression(expression);
      
      if (!isFinite(result)) {
        throw new Error('Cannot divide by zero');
      }

      // Update state
      this.addToHistory(`${this.currentExpression} = ${this.formatResult(result)}`);
      this.lastResult = result;
      this.currentInput = this.formatResult(result);
      this.currentExpression = '';
      this.isNewCalculation = true;

      // Visual feedback
      this.display.classList.add('success');
      setTimeout(() => this.display.classList.remove('success'), 500);

    } catch (error) {
      this.showError(error.message || 'Error');
    }
  }

  /**
   * Safely evaluate mathematical expression
   */
  evaluateExpression(expression) {
    // Remove any non-mathematical characters for security
    if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
      throw new Error('Invalid characters in expression');
    }
    
    try {
      return Function(`"use strict"; return (${expression})`)();
    } catch (error) {
      throw new Error('Invalid expression');
    }
  }

  /**
   * Validate parentheses matching
   */
  validateParentheses(expression) {
    let count = 0;
    for (let char of expression) {
      if (char === '(') count++;
      if (char === ')') count--;
      if (count < 0) return false;
    }
    return count === 0;
  }

  /**
   * Format result for display
   */
  formatResult(result) {
    if (Number.isInteger(result)) {
      return result.toString();
    }
    return parseFloat(result.toFixed(10)).toString();
  }

  /**
   * Clear current input
   */
  clear() {
    this.currentInput = '0';
  }

  /**
   * Clear everything
   */
  allClear() {
    this.currentInput = '0';
    this.currentExpression = '';
    this.isNewCalculation = true;
    this.history.textContent = '';
  }

  /**
   * Backspace operation
   */
  backspace() {
    if (this.isNewCalculation) return;

    if (this.currentInput.length > 1) {
      this.currentInput = this.currentInput.slice(0, -1);
      this.currentExpression = this.currentExpression.slice(0, -1);
    } else {
      this.currentInput = '0';
      this.currentExpression = this.currentExpression.slice(0, -1);
    }
  }

  /**
   * Show error message
   */
  showError(message) {
    this.currentInput = message;
    this.display.classList.add('error');
    setTimeout(() => {
      this.display.classList.remove('error');
      this.currentInput = '0';
      this.currentExpression = '';
      this.isNewCalculation = true;
      this.updateDisplay();
    }, 2000);
  }

  /**
   * Add calculation to history
   */
  addToHistory(calculation) {
    this.calculationHistory.push(calculation);
    if (this.calculationHistory.length > 5) {
      this.calculationHistory.shift();
    }
    this.history.textContent = this.calculationHistory.join(' | ');
  }

  /**
   * Highlight matching parentheses
   */
  highlightMatchingParentheses() {
    // This is a simplified version - in a full implementation,
    // you might want to highlight matching parentheses in the expression
    const openParens = (this.currentExpression.match(/\(/g) || []).length;
    const closeParens = (this.currentExpression.match(/\)/g) || []).length;
    
    if (openParens !== closeParens) {
      this.expression.style.color = '#ef4444';
    } else {
      this.expression.style.color = '';
    }
  }

  /**
   * Update display elements
   */
  updateDisplay() {
    this.display.textContent = this.currentInput;
    this.expression.textContent = this.currentExpression || '';
  }

  /**
   * Update result magnitude gauge
   */
  updateGauge() {
    const value = Math.abs(parseFloat(this.currentInput) || 0);
    let percentage = 0;
    
    if (value > 0) {
      // Logarithmic scale for better visualization
      percentage = Math.min(Math.log10(value + 1) * 20, 100);
    }
    
    this.gaugeBar.style.width = `${percentage}%`;
  }

  /**
   * Toggle theme
   */
  toggleTheme() {
    this.isDarkTheme = !this.isDarkTheme;
    document.body.classList.toggle('light-theme', !this.isDarkTheme);
    
    const icon = this.themeToggle.querySelector('i');
    icon.className = this.isDarkTheme ? 'fas fa-sun' : 'fas fa-moon';
    
    this.saveSettings();
  }

  /**
   * Toggle sound effects
   */
  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    const icon = this.soundToggle.querySelector('i');
    icon.className = this.soundEnabled ? 'fas fa-volume-up' : 'fas fa-volume-mute';
    
    this.saveSettings();
  }

  /**
   * Play button click sound
   */
  playSound() {
    if (!this.soundEnabled) return;
    
    // Create audio context for button click sound
    if (typeof AudioContext !== 'undefined' || typeof webkitAudioContext !== 'undefined') {
      const audioContext = new (AudioContext || webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      gain.gain.setValueAtTime(0.1, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
      
      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.1);
    }
  }

  /**
   * Save settings to localStorage
   */
  saveSettings() {
    const settings = {
      isDarkTheme: this.isDarkTheme,
      soundEnabled: this.soundEnabled
    };
    localStorage.setItem('calculatorSettings', JSON.stringify(settings));
  }

  /**
   * Load settings from localStorage
   */
  loadSettings() {
    try {
      const saved = localStorage.getItem('calculatorSettings');
      if (saved) {
        const settings = JSON.parse(saved);
        this.isDarkTheme = settings.isDarkTheme !== false; // default to true
        this.soundEnabled = settings.soundEnabled !== false; // default to true
        
        // Apply theme
        document.body.classList.toggle('light-theme', !this.isDarkTheme);
        const themeIcon = this.themeToggle.querySelector('i');
        themeIcon.className = this.isDarkTheme ? 'fas fa-sun' : 'fas fa-moon';
        
        // Apply sound setting
        const soundIcon = this.soundToggle.querySelector('i');
        soundIcon.className = this.soundEnabled ? 'fas fa-volume-up' : 'fas fa-volume-mute';
      }
    } catch (error) {
      console.log('Could not load settings:', error);
    }
  }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new AdvancedCalculator();
});
