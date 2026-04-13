// Factorial function
export const factorial = (n) => {
  if (n <= 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
};

// Get exact function value
export const exactFunction = (type, x) => {
  switch (type) {
    case 'sin':
      return Math.sin(x);
    case 'cos':
      return Math.cos(x);
    case 'exp':
      return Math.exp(x);
    default:
      return 0;
  }
};

// Calculate Taylor approximation
export const taylorApproximation = (type, x, a = 0, terms = 5) => {
  let result = 0;
  const h = x - a;

  switch (type) {
    case 'sin':
      // sin(x) = sin(a) * Σ(-1)^n * (x-a)^(2n) / (2n)! + cos(a) * Σ(-1)^n * (x-a)^(2n+1) / (2n+1)!
      for (let n = 0; n < terms; n++) {
        result += (Math.sin(a) * Math.pow(-1, n) * Math.pow(h, 2 * n)) / factorial(2 * n);
        result += (Math.cos(a) * Math.pow(-1, n) * Math.pow(h, 2 * n + 1)) / factorial(2 * n + 1);
      }
      break;

    case 'cos':
      // cos(x) = cos(a) * Σ(-1)^n * (x-a)^(2n) / (2n)! - sin(a) * Σ(-1)^n * (x-a)^(2n+1) / (2n+1)!
      for (let n = 0; n < terms; n++) {
        result += (Math.cos(a) * Math.pow(-1, n) * Math.pow(h, 2 * n)) / factorial(2 * n);
        result -= (Math.sin(a) * Math.pow(-1, n) * Math.pow(h, 2 * n + 1)) / factorial(2 * n + 1);
      }
      break;

    case 'exp':
      // e^x = e^a * Σ (x-a)^n / n! from n=0 to ∞
      const baseValue = Math.exp(a);
      for (let n = 0; n < terms; n++) {
        result += baseValue * (Math.pow(h, n) / factorial(n));
      }
      break;

    default:
      return 0;
  }

  return result;
};

// Get Taylor polynomial terms for display
export const getTaylorTerms = (type, terms, a = 0) => {
  const termsList = [];

  switch (type) {
    case 'sin':
      for (let n = 0; n < terms; n++) {
        const power = 2 * n + 1;
        const denom = factorial(power);
        const sign = n === 0 ? '' : (n % 2 === 0 ? ' + ' : ' − ');
        
        if (n === 0) {
          termsList.push(`x`);
        } else if (n === 1) {
          termsList.push(`x³/6`);
        } else if (n === 2) {
          termsList.push(`x⁵/120`);
        } else {
          termsList.push(`x^${power}/${denom}`);
        }
      }
      break;

    case 'cos':
      for (let n = 0; n < terms; n++) {
        const power = 2 * n;
        const denom = factorial(power);
        const sign = n === 0 ? '' : (n % 2 === 0 ? ' + ' : ' − ');
        
        if (n === 0) {
          termsList.push(`1`);
        } else if (n === 1) {
          termsList.push(`x²/2`);
        } else if (n === 2) {
          termsList.push(`x⁴/24`);
        } else {
          termsList.push(`x^${power}/${denom}`);
        }
      }
      break;

    case 'exp':
      for (let n = 0; n < terms; n++) {
        if (n === 0) {
          termsList.push(`1`);
        } else if (n === 1) {
          termsList.push(`x`);
        } else if (n === 2) {
          termsList.push(`x²/2!`);
        } else if (n === 3) {
          termsList.push(`x³/6`);
        } else {
          termsList.push(`x^${n}/${factorial(n)}`);
        }
      }
      break;

    default:
      break;
  }

  return termsList;
};

// Calculate absolute error
export const calculateError = (exact, approximation) => {
  return Math.abs(exact - approximation);
};

// Generate data for graph
export const generateGraphData = (type, terms, a = 0, range = 6, points = 200) => {
  const data = [];
  const step = range / points;

  for (let x = -range / 2; x <= range / 2; x += step) {
    const exact = exactFunction(type, x);
    const approximation = taylorApproximation(type, x, a, terms);

    data.push({
      x: parseFloat(x.toFixed(4)),
      exact: parseFloat(exact.toFixed(6)),
      taylor: parseFloat(approximation.toFixed(6)),
    });
  }

  return data;
};

// Generate step-by-step approximation for e^1
export const generateExampleSteps = () => {
  const x = 1;
  const steps = [];

  for (let n = 1; n <= 5; n++) {
    const approx = taylorApproximation('exp', x, 0, n);
    steps.push({
      terms: n,
      approximation: approx.toFixed(6),
      terms_text: getTaylorTerms('exp', n, 0).join(' + '),
    });
  }

  return steps;
};

// Calculate percentage error
export const getPercentageError = (exact, approximation) => {
  if (exact === 0) return 0;
  return ((Math.abs(exact - approximation) / Math.abs(exact)) * 100).toFixed(4);
};
