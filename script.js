// DOM Elements
const billInput = document.getElementById('bill-amount');
const peopleInput = document.getElementById('people-count');
const customTipInput = document.getElementById('custom-tip');
const tipButtons = document.querySelectorAll('.tip-btn');
const resetBtn = document.getElementById('reset-btn');

const tipPerPersonEl = document.getElementById('tip-per-person');
const totalPerPersonEl = document.getElementById('total-per-person');

// Error Elements
const billError = document.getElementById('bill-error');
const tipError = document.getElementById('tip-error');
const peopleError = document.getElementById('people-error');

// State
let billValue = 0;
let tipValue = 0; // percentage
let peopleValue = 1;

// Initialization
function init() {
  // Add Event Listeners
  billInput.addEventListener('input', handleBillInput);
  peopleInput.addEventListener('input', handlePeopleInput);
  customTipInput.addEventListener('input', handleCustomTipInput);
  
  tipButtons.forEach(btn => {
    btn.addEventListener('click', handleTipButtonClick);
  });
  
  resetBtn.addEventListener('click', resetApp);
  
  // Set default state
  calculateResults();
}

function showError(element, message, inputElement = null) {
  element.textContent = message;
  element.classList.add('visible');
  if (inputElement) {
    inputElement.classList.add('invalid');
  }
}

function clearError(element, inputElement = null) {
  element.textContent = '';
  element.classList.remove('visible');
  if (inputElement) {
    inputElement.classList.remove('invalid');
  }
}

function updateResetButtonState() {
  if (billInput.value !== '' || customTipInput.value !== '' || tipValue !== 0 || peopleInput.value !== '') {
    resetBtn.disabled = false;
  } else {
    resetBtn.disabled = true;
  }
}

// Event Handlers
function handleBillInput(e) {
  const value = e.target.value;
  
  if (value === '') {
    billValue = 0;
    clearError(billError, billInput);
  } else {
    const num = parseFloat(value);
    if (isNaN(num) || num <= 0) {
      showError(billError, "Must be > 0", billInput);
      billValue = 0;
    } else {
      clearError(billError, billInput);
      billValue = num;
    }
  }
  
  updateResetButtonState();
  calculateResults();
}

function handlePeopleInput(e) {
  const value = e.target.value;
  
  if (value === '') {
    peopleValue = 1; // Default to 1 internally if empty so it doesn't break, but show 0.00
    clearError(peopleError, peopleInput);
  } else {
    const num = parseInt(value, 10);
    // Validation: must be a positive integer >= 1
    if (isNaN(num) || num < 1 || !Number.isInteger(parseFloat(value))) {
      showError(peopleError, "Must be an integer >= 1", peopleInput);
      peopleValue = 0; // Trigger zero logic in calculate
    } else {
      clearError(peopleError, peopleInput);
      peopleValue = num;
    }
  }
  
  updateResetButtonState();
  calculateResults();
}

function handleTipButtonClick(e) {
  // Clear custom tip
  customTipInput.value = '';
  clearError(tipError, customTipInput);
  
  // Update active state on buttons
  tipButtons.forEach(btn => btn.classList.remove('active'));
  e.target.classList.add('active');
  
  tipValue = parseFloat(e.target.dataset.tip);
  
  updateResetButtonState();
  calculateResults();
}

function handleCustomTipInput(e) {
  const value = e.target.value;
  
  // Remove active state from preset buttons
  tipButtons.forEach(btn => btn.classList.remove('active'));
  
  if (value === '') {
    tipValue = 0;
    clearError(tipError, customTipInput);
  } else {
    const num = parseFloat(value);
    if (isNaN(num) || num < 0 || num > 1000) { // Sensible upper bound: 1000%
      showError(tipError, "Must be 0-1000%", customTipInput);
      tipValue = 0;
    } else {
      clearError(tipError, customTipInput);
      tipValue = num;
    }
  }
  
  updateResetButtonState();
  calculateResults();
}

function resetApp() {
  // Reset inputs
  billInput.value = '';
  peopleInput.value = '';
  customTipInput.value = '';
  
  // Clear active states
  tipButtons.forEach(btn => btn.classList.remove('active'));
  
  // Clear errors
  clearError(billError, billInput);
  clearError(peopleError, peopleInput);
  clearError(tipError, customTipInput);
  
  // Reset State
  billValue = 0;
  tipValue = 0;
  peopleValue = 1;
  
  // Update UI
  updateResetButtonState();
  calculateResults();
}

function calculateResults() {
  // If inputs are empty or invalid, show $0.00
  if (billValue === 0 || peopleValue === 0 || peopleInput.value === '') {
    tipPerPersonEl.textContent = '$0.00';
    totalPerPersonEl.textContent = '$0.00';
    return;
  }
  
  const tipAmount = billValue * (tipValue / 100);
  const totalAmount = billValue + tipAmount;
  
  const tipPerPerson = tipAmount / peopleValue;
  const totalPerPerson = totalAmount / peopleValue;
  
  // Rounding Policy: Round up to the nearest cent (Math.ceil)
  // To avoid floating point issues, multiply by 100, ceil, then divide by 100.
  // We use round up so the group never underpays the restaurant.
  const roundedTipPerPerson = Math.ceil(tipPerPerson * 100) / 100;
  const roundedTotalPerPerson = Math.ceil(totalPerPerson * 100) / 100;
  
  // Format to 2 decimal places
  tipPerPersonEl.textContent = '$' + roundedTipPerPerson.toFixed(2);
  totalPerPersonEl.textContent = '$' + roundedTotalPerPerson.toFixed(2);
}

// Boot up
init();
