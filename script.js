const voltageSlider = document.getElementById('voltage');
const resistanceSlider = document.getElementById('resistance');
const currentSlider = document.getElementById('current');
const voltageValue = document.getElementById('voltageValue');
const resistanceValue = document.getElementById('resistanceValue');
const currentValue = document.getElementById('currentValue');
const expressionText = document.getElementById('expression');
const statusText = document.getElementById('status');
const svgVoltage = document.getElementById('svgVoltage');
const svgResistance = document.getElementById('svgResistance');
const svgCurrent = document.getElementById('svgCurrent');

let activeSlider = 'voltage';

function formatNumber(value, digits = 2) {
  return parseFloat(value).toFixed(digits);
}

function updateOutputs() {
  const voltage = parseFloat(voltageSlider.value);
  const resistance = parseFloat(resistanceSlider.value);
  const current = parseFloat(currentSlider.value);

  voltageValue.textContent = `${formatNumber(voltage, 1)} V`;
  resistanceValue.textContent = `${formatNumber(resistance, 1)} Ω`;
  currentValue.textContent = `${formatNumber(current, 2)} A`;

  svgVoltage.textContent = formatNumber(voltage, 1);
  svgResistance.textContent = formatNumber(resistance, 1);
  svgCurrent.textContent = formatNumber(current, 2);

  expressionText.textContent = `${formatNumber(voltage, 1)} V = ${formatNumber(current, 2)} A × ${formatNumber(resistance, 1)} Ω`;
  const expectedVoltage = current * resistance;
  const difference = Math.abs(voltage - expectedVoltage);

  if (difference < 0.1) {
    statusText.textContent = 'Values are consistent with Ohm’s law.';
    statusText.style.color = '#166534';
  } else {
    statusText.textContent = `Current values are not exact. Expected ${formatNumber(expectedVoltage, 1)} V from I × R.`;
    statusText.style.color = '#b91c1c';
  }
}

function recompute() {
  const voltage = parseFloat(voltageSlider.value);
  const resistance = parseFloat(resistanceSlider.value);
  const current = parseFloat(currentSlider.value);

  if (activeSlider === 'voltage') {
    if (resistance > 0) {
      currentSlider.value = Math.min(5, voltage / resistance);
    }
  } else if (activeSlider === 'resistance') {
    if (current > 0) {
      const computedVoltage = current * resistance;
      voltageSlider.value = Math.min(20, computedVoltage);
    } else {
      currentSlider.value = Math.min(5, voltage / resistance);
    }
  } else if (activeSlider === 'current') {
    const computedVoltage = current * resistance;
    voltageSlider.value = Math.min(20, computedVoltage);
  }

  updateOutputs();
}

voltageSlider.addEventListener('input', () => {
  activeSlider = 'voltage';
  recompute();
});

resistanceSlider.addEventListener('input', () => {
  activeSlider = 'resistance';
  recompute();
});

currentSlider.addEventListener('input', () => {
  activeSlider = 'current';
  recompute();
});

updateOutputs();
