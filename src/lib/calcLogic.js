// src/calcLogic.js
// Single source of truth for all 10 calculations
// Returns a formatted string rounded to exactly 5 decimal places or an error message

export const calcList = [
  { id: 'dc-power', name: '1. DC Power (P = V × I)' },
  { id: 'ac-single-phase', name: '2. AC Single-Phase Power (P = V × I × PF)' },
  { id: 'three-phase', name: '3. Three-Phase Power (P = √3 × V × I × PF)' },
  { id: 'ohm-voltage', name: '4. Ohm’s Law – Voltage (V = I × R)' },
  { id: 'ohm-current', name: '5. Ohm’s Law – Current (I = V / R)' },
  { id: 'ohm-resistance', name: '6. Ohm’s Law – Resistance (R = V / I)' },
  { id: 'power-current', name: '7. Power from Resistance (Current) (P = I² × R)' },
  { id: 'power-voltage', name: '8. Power from Resistance (Voltage) (P = V² / R)' },
  { id: 'capacitor-energy', name: '9. Capacitor Energy Storage (E = ½ × C × V²)' },
  { id: 'resonant-frequency', name: '10. Resonant Frequency of LC Circuit (f = 1 / (2π√(L×C)))' }
];

export const calcConfigs = {
  'dc-power': {
    name: 'DC Power (P = V × I)',
    inputs: [
      { key: 'v', label: 'Voltage', unit: 'V', placeholder: '12.00000' },
      { key: 'i', label: 'Current', unit: 'A', placeholder: '5.00000' }
    ],
    compute: (vals) => {
      const v = parseFloat(vals.v);
      const i = parseFloat(vals.i);
      if (isNaN(v) || isNaN(i)) return 'Enter valid numbers';
      const p = v * i;
      return p.toFixed(5) + ' W';
    }
  },

  'ac-single-phase': {
    name: 'AC Single-Phase Power (P = V × I × PF)',
    inputs: [
      { key: 'v', label: 'Voltage', unit: 'V', placeholder: '230.00000' },
      { key: 'i', label: 'Current', unit: 'A', placeholder: '10.00000' },
      { key: 'pf', label: 'Power Factor', unit: '', placeholder: '0.85000' }
    ],
    compute: (vals) => {
      const v = parseFloat(vals.v);
      const i = parseFloat(vals.i);
      const pf = parseFloat(vals.pf);
      if (isNaN(v) || isNaN(i) || isNaN(pf)) return 'Enter valid numbers';
      if (pf < 0 || pf > 1) return 'Power Factor must be between 0 and 1';
      const p = v * i * pf;
      return p.toFixed(5) + ' W';
    }
  },

  'three-phase': {
    name: 'Three-Phase Power (P = √3 × V × I × PF)',
    inputs: [
      { key: 'v', label: 'Voltage', unit: 'V', placeholder: '400.00000' },
      { key: 'i', label: 'Current', unit: 'A', placeholder: '10.00000' },
      { key: 'pf', label: 'Power Factor', unit: '', placeholder: '0.85000' }
    ],
    compute: (vals) => {
      const v = parseFloat(vals.v);
      const i = parseFloat(vals.i);
      const pf = parseFloat(vals.pf);
      if (isNaN(v) || isNaN(i) || isNaN(pf)) return 'Enter valid numbers';
      if (pf < 0 || pf > 1) return 'Power Factor must be between 0 and 1';
      const p = Math.sqrt(3) * v * i * pf;
      return p.toFixed(5) + ' W';
    }
  },

  'ohm-voltage': {
    name: 'Ohm’s Law – Voltage (V = I × R)',
    inputs: [
      { key: 'i', label: 'Current', unit: 'A', placeholder: '2.00000' },
      { key: 'r', label: 'Resistance', unit: 'Ω', placeholder: '10.00000' }
    ],
    compute: (vals) => {
      const i = parseFloat(vals.i);
      const r = parseFloat(vals.r);
      if (isNaN(i) || isNaN(r)) return 'Enter valid numbers';
      const v = i * r;
      return v.toFixed(5) + ' V';
    }
  },

  'ohm-current': {
    name: 'Ohm’s Law – Current (I = V / R)',
    inputs: [
      { key: 'v', label: 'Voltage', unit: 'V', placeholder: '12.00000' },
      { key: 'r', label: 'Resistance', unit: 'Ω', placeholder: '6.00000' }
    ],
    compute: (vals) => {
      const v = parseFloat(vals.v);
      const r = parseFloat(vals.r);
      if (isNaN(v) || isNaN(r)) return 'Enter valid numbers';
      if (r === 0) return 'Error: Division by zero';
      const i = v / r;
      return i.toFixed(5) + ' A';
    }
  },

  'ohm-resistance': {
    name: 'Ohm’s Law – Resistance (R = V / I)',
    inputs: [
      { key: 'v', label: 'Voltage', unit: 'V', placeholder: '12.00000' },
      { key: 'i', label: 'Current', unit: 'A', placeholder: '2.00000' }
    ],
    compute: (vals) => {
      const v = parseFloat(vals.v);
      const i = parseFloat(vals.i);
      if (isNaN(v) || isNaN(i)) return 'Enter valid numbers';
      if (i === 0) return 'Error: Division by zero';
      const r = v / i;
      return r.toFixed(5) + ' Ω';
    }
  },

  'power-current': {
    name: 'Power from Resistance (Current) (P = I² × R)',
    inputs: [
      { key: 'i', label: 'Current', unit: 'A', placeholder: '5.00000' },
      { key: 'r', label: 'Resistance', unit: 'Ω', placeholder: '10.00000' }
    ],
    compute: (vals) => {
      const i = parseFloat(vals.i);
      const r = parseFloat(vals.r);
      if (isNaN(i) || isNaN(r)) return 'Enter valid numbers';
      const p = i * i * r;
      return p.toFixed(5) + ' W';
    }
  },

  'power-voltage': {
    name: 'Power from Resistance (Voltage) (P = V² / R)',
    inputs: [
      { key: 'v', label: 'Voltage', unit: 'V', placeholder: '12.00000' },
      { key: 'r', label: 'Resistance', unit: 'Ω', placeholder: '6.00000' }
    ],
    compute: (vals) => {
      const v = parseFloat(vals.v);
      const r = parseFloat(vals.r);
      if (isNaN(v) || isNaN(r)) return 'Enter valid numbers';
      if (r === 0) return 'Error: Division by zero';
      const p = (v * v) / r;
      return p.toFixed(5) + ' W';
    }
  },

  'capacitor-energy': {
    name: 'Capacitor Energy Storage (E = ½ × C × V²)',
    inputs: [
      { key: 'c', label: 'Capacitance', unit: 'F', placeholder: '0.00001' },
      { key: 'v', label: 'Voltage', unit: 'V', placeholder: '12.00000' }
    ],
    compute: (vals) => {
      const c = parseFloat(vals.c);
      const v = parseFloat(vals.v);
      if (isNaN(c) || isNaN(v)) return 'Enter valid numbers';
      const e = 0.5 * c * v * v;
      return e.toFixed(5) + ' J';
    }
  },

  'resonant-frequency': {
    name: 'Resonant Frequency of LC Circuit (f = 1 / (2π√(L×C)))',
    inputs: [
      { key: 'l', label: 'Inductance', unit: 'H', placeholder: '0.001' },
      { key: 'c', label: 'Capacitance', unit: 'F', placeholder: '0.000001' }
    ],
    compute: (vals) => {
      const l = parseFloat(vals.l);
      const c = parseFloat(vals.c);
      if (isNaN(l) || isNaN(c)) return 'Enter valid numbers';
      if (l <= 0 || c <= 0) return 'Error: Values must be positive';
      const f = 1 / (2 * Math.PI * Math.sqrt(l * c));
      return f.toFixed(5) + ' Hz';
    }
  }
};