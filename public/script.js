// When the form is submitted
document.getElementById('vacation-form').onsubmit = (e) => {

  clearErrors();
  let isValid = true;

  // Destination check
  let dest = document.getElementById('destination').value.trim();
  if (!dest) {
    show('err-destination');
    isValid = false;
  }

  // Date check
  let dateVal = document.getElementById('date').value;
  if (!dateVal) {
    show('err-date');
    isValid = false;
  }

  // Travelers check 
  let travelers = parseInt(document.getElementById('travelers').value);
  if (isNaN(travelers) || travelers < 1) {
    show('err-travelers');
    isValid = false;
  }

  // stop submit if any error
  if (!isValid) {
    e.preventDefault(); 
  }

  return isValid;
};

// Show one error message
function show(id) {
  document.getElementById(id).style.display = 'block';
}

// Hide all error messages
function clearErrors() {
  let errors = document.getElementsByClassName('error');
  for (let i = 0; i < errors.length; i++) {
    errors[i].style.display = 'none';
  }
}

// Reset errors as user types
function setupErrorClear() {
  let fields = ['destination', 'date', 'travelers'];
  for (let i = 0; i < fields.length; i++) {
    let input = document.getElementById(fields[i]);
    input.addEventListener('input', clearErrors);
  }
}

setupErrorClear();
