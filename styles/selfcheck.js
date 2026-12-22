// Accessible client-side numeric & conceptual self-check helper for SW 8409 R Labs
window.checkNumericAnswer = function (inputId, feedbackId, expected, tolerance, hint) {
  var inp = document.getElementById(inputId);
  var fb = document.getElementById(feedbackId);
  if (!inp || !fb) return;
  var raw = inp.value.trim();
  var val = parseFloat(raw);
  if (raw === '' || isNaN(val)) {
    fb.className = 'self-check-feedback self-check-fail';
    fb.textContent = 'Please enter a numeric value from your R output.';
    return;
  }
  if (Math.abs(val - expected) <= tolerance) {
    fb.className = 'self-check-feedback self-check-pass';
    fb.textContent = 'Correct! Your R result (' + val + ') matches the verified value (' + expected + ').';
  } else {
    fb.className = 'self-check-feedback self-check-fail';
    fb.textContent = 'Not quite yet (' + val + '). Hint: ' + hint;
  }
};
