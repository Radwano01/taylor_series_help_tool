import { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Calculate factorial
const factorial = (n) => {
  if (n <= 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
};

// Limit definition: (1 + 1/n)^n
const limitMethod = (n) => {
  return Math.pow(1 + 1 / n, n);
};

// Taylor series: sum_{k=0}^{n} (1 / k!)
const taylorMethod = (n) => {
  let sum = 0;
  for (let k = 0; k <= n; k++) {
    sum += 1 / factorial(k);
  }
  return sum;
};

// Adaptive benchmark - adjust repetitions based on n so timing is always measurable
const benchmarkAdaptive = (methodFn, n) => {
  let repetitions = 100000; // Start with 100k repetitions
  
  // For larger n, reduce repetitions since each call takes longer
  if (n > 5) repetitions = 50000;
  if (n > 7) repetitions = 20000;
  if (n > 8) repetitions = 10000;
  
  const start = performance.now();
  for (let i = 0; i < repetitions; i++) {
    methodFn(n);
  }
  const end = performance.now();
  
  // Return total time (don't average - show absolute runtime)
  return Math.max(end - start, 0.001); // Ensure at least 0.001 ms to avoid 0.000
};

// Format numbers in user-friendly way
const formatError = (value) => {
  if (value === 0) return '0';
  if (value < 0.0001) {
    // For very small values, use scientific notation
    const exponent = Math.floor(Math.log10(Math.abs(value)));
    const mantissa = value / Math.pow(10, exponent);
    return `${mantissa.toFixed(2)} × 10^${exponent}`;
  }
  if (value < 1) {
    return value.toFixed(8);
  }
  return value.toFixed(6);
};

const formatValue = (value) => {
  return value.toFixed(6);
};

const formatRuntime = (ms) => {
  if (ms < 0.001) return '< 0.001';
  return ms.toFixed(3);
};

// Generate convergence data up to maxN (dynamic based on slider)
const generateConvergenceData = (maxN) => {
  const data = [];
  const trueValue = Math.E;

  for (let n = 1; n <= maxN; n++) {
    const limitApprox = limitMethod(n);
    const taylorApprox = taylorMethod(n);
    const limitError = Math.abs(limitApprox - trueValue);
    const taylorError = Math.abs(taylorApprox - trueValue);

    data.push({
      n,
      limitError,
      taylorError,
      limitApprox,
      taylorApprox,
    });
  }

  return data;
};

// Generate runtime data up to maxN
const generateRuntimeData = (maxN) => {
  const data = [];

  for (let n = 1; n <= maxN; n++) {
    const limitRuntimeMs = benchmarkAdaptive(limitMethod, n);
    const taylorRuntimeMs = benchmarkAdaptive(taylorMethod, n);

    data.push({
      n,
      limitRuntimeMs,
      taylorRuntimeMs,
    });
  }

  return data;
};

export default function ExampleSection() {
  const [numTerms, setNumTerms] = useState(5);
  const trueValue = Math.E;

  // Calculate the exact value of e
  const exactValueE = Math.exp(1);

  // Calculate approximations with current numTerms
  const limitValueE = limitMethod(numTerms);
  const taylorValueE = taylorMethod(numTerms);

  // Calculate errors
  const limitError = Math.abs(limitValueE - exactValueE);
  const taylorError = Math.abs(taylorValueE - exactValueE);

  // Generate convergence data based on slider value (memoized)
  const convergenceData = useMemo(() => generateConvergenceData(numTerms), [numTerms]);

  // Generate runtime data based on slider value (memoized)
  const runtimeData = useMemo(() => generateRuntimeData(numTerms), [numTerms]);

  // Measure runtime for current slider value
  const currentLimitRuntime = useMemo(() => benchmarkAdaptive(limitMethod, numTerms), [numTerms]);
  const currentTaylorRuntime = useMemo(() => benchmarkAdaptive(taylorMethod, numTerms), [numTerms]);

  return (
    <section className="section-container bg-gradient-to-b from-white to-slate-50">
      <div className="mb-12">
        <h2 className="section-title">Convergence & Runtime Comparison: Limit vs Taylor Series</h2>
        <p className="section-subtitle">
          Mathematical comparison and runtime benchmarks of two methods to approximate Euler's number e.
        </p>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Exact Value Card */}
        <div className="card bg-white border-2 border-sky-300">
          <p className="text-xs text-slate-600 font-medium mb-2">Exact Value of e</p>
          <p className="text-3xl font-bold text-sky-600 font-mono">{formatValue(exactValueE)}</p>
          <p className="text-xs text-slate-500 mt-3">e = 2.71828182845904523536...</p>
        </div>

        {/* Limit Method Card */}
        <div className="card bg-white border-2 border-red-300">
          <p className="text-xs text-slate-600 font-medium mb-2">Limit Definition (n={numTerms})</p>
          <p className="text-3xl font-bold text-red-600 font-mono">{formatValue(limitValueE)}</p>
          <div className="space-y-2 mt-3">
            <div>
              <p className="text-xs text-slate-500">Error:</p>
              <p className="text-sm font-semibold text-red-700">{formatError(limitError)}</p>
            </div>
            <div className="pt-1 border-t border-red-200">
              <p className="text-xs text-slate-500">Runtime:</p>
              <p className="text-xl font-bold text-red-600">⏱️ {formatRuntime(currentLimitRuntime)} ms</p>
            </div>
          </div>
        </div>

        {/* Taylor Series Card */}
        <div className="card bg-white border-2 border-green-300">
          <p className="text-xs text-slate-600 font-medium mb-2">Taylor Series (n={numTerms})</p>
          <p className="text-3xl font-bold text-emerald-600 font-mono">{formatValue(taylorValueE)}</p>
          <div className="space-y-2 mt-3">
            <div>
              <p className="text-xs text-slate-500">Error:</p>
              <p className="text-sm font-semibold text-emerald-700">{formatError(taylorError)}</p>
            </div>
            <div className="pt-1 border-t border-green-200">
              <p className="text-xs text-slate-500">Runtime:</p>
              <p className="text-xl font-bold text-emerald-600">⏱️ {formatRuntime(currentTaylorRuntime)} ms</p>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="card mb-8 bg-blue-50 border-l-4 border-sky-500">
        <h3 className="font-bold text-lg text-slate-900 mb-4">⚙️ Adjust Number of Terms</h3>
        <div>
          <label className="label flex justify-between">
            <span>Number of Terms (n)</span>
            <span className="text-sky-600 font-bold">{numTerms}</span>
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={numTerms}
            onChange={(e) => setNumTerms(parseInt(e.target.value))}
            className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-500"
          />
          <p className="text-xs text-slate-600 mt-3">
            💡 Adjust n to see both convergence and runtime update in real-time.
          </p>
        </div>
      </div>

      {/* Convergence Chart */}
      <div className="card mb-8">
        <h3 className="font-bold text-xl text-slate-900 mb-2">Convergence Comparison: Limit vs Taylor Series</h3>
        <p className="text-sm text-slate-600 mb-6">
          This graph shows approximation error versus number of terms. Lower error means a better approximation. The Taylor series reaches the true value of e much faster than the limit definition.
        </p>

        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={convergenceData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="n"
              stroke="#64748b"
              label={{ value: 'Number of Terms (n)', position: 'insideBottomRight', offset: -5, fontSize: 12 }}
            />
            <YAxis
              stroke="#64748b"
              scale="log"
              domain={[1e-16, 1]}
              label={{ value: 'Approximation Error (log scale)', angle: -90, position: 'insideLeft', offset: 10 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #cbd5e1',
                borderRadius: '8px',
                padding: '12px',
              }}
              formatter={(value, name) => {
                if (name === 'limitError' || name === 'taylorError') {
                  return formatError(value);
                }
                return formatValue(value);
              }}
              labelStyle={{ color: '#1e293b' }}
              labelFormatter={(value) => `n = ${value}`}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }} contentStyle={{ color: '#1e293b' }} />

            {/* Limit method - RED */}
            <Line
              type="monotone"
              dataKey="limitError"
              stroke="#ef4444"
              strokeWidth={3}
              dot={{ fill: '#ef4444', r: 5 }}
              activeDot={{ r: 7 }}
              name="Limit Method: (1 + 1/n)^n"
              isAnimationActive={true}
              animationDuration={500}
            />

            {/* Taylor series - GREEN */}
            <Line
              type="monotone"
              dataKey="taylorError"
              stroke="#10b981"
              strokeWidth={3}
              dot={{ fill: '#10b981', r: 5 }}
              activeDot={{ r: 7 }}
              name="Taylor Series: Σ(1/k!)"
              isAnimationActive={true}
              animationDuration={500}
            />
          </LineChart>
        </ResponsiveContainer>

        <div className="mt-6 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-4 h-1 bg-red-500 rounded"></div>
            <p className="text-sm text-slate-700">
              <strong>Red line (Limit Method):</strong> Converges slowly. Requires many terms for reasonable accuracy.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-1 bg-emerald-500 rounded"></div>
            <p className="text-sm text-slate-700">
              <strong>Green line (Taylor Series):</strong> Converges much faster. Achieves high accuracy with fewer terms.
            </p>
          </div>
        </div>
      </div>

      {/* Runtime Chart */}
      <div className="card mb-8">
        <h3 className="font-bold text-xl text-slate-900 mb-2">Runtime Comparison in Milliseconds</h3>
        <p className="text-sm text-slate-600 mb-6">
          This chart shows measured execution time in milliseconds. Runtime is benchmarked by repeating each method many times so the comparison is visible and fair.
        </p>

        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={runtimeData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="n"
              stroke="#64748b"
              label={{ value: 'Number of Terms (n)', position: 'insideBottomRight', offset: -5, fontSize: 12 }}
            />
            <YAxis
              stroke="#64748b"
              label={{ value: 'Execution Time (ms)', angle: -90, position: 'insideLeft', offset: 10 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #cbd5e1',
                borderRadius: '8px',
                padding: '12px',
              }}
              formatter={(value) => {
                return formatRuntime(value) + ' ms';
              }}
              labelStyle={{ color: '#1e293b' }}
              labelFormatter={(value) => `n = ${value}`}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }} contentStyle={{ color: '#1e293b' }} />

            {/* Limit Method Runtime - RED */}
            <Line
              type="monotone"
              dataKey="limitRuntimeMs"
              stroke="#ef4444"
              strokeWidth={3}
              dot={{ fill: '#ef4444', r: 5 }}
              activeDot={{ r: 7 }}
              name="Limit Method"
              isAnimationActive={true}
              animationDuration={500}
            />

            {/* Taylor Series Runtime - GREEN */}
            <Line
              type="monotone"
              dataKey="taylorRuntimeMs"
              stroke="#10b981"
              strokeWidth={3}
              dot={{ fill: '#10b981', r: 5 }}
              activeDot={{ r: 7 }}
              name="Taylor Series"
              isAnimationActive={true}
              animationDuration={500}
            />
          </LineChart>
        </ResponsiveContainer>

        <div className="mt-6 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-4 h-1 bg-red-500 rounded"></div>
            <p className="text-sm text-slate-700">
              <strong>Red line:</strong> Execution time for the limit definition method.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-1 bg-emerald-500 rounded"></div>
            <p className="text-sm text-slate-700">
              <strong>Green line:</strong> Execution time for the Taylor series method.
            </p>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-8 bg-gradient-to-r from-sky-500 to-blue-600 rounded-xl p-8 text-white">
        <h3 className="text-2xl font-bold mb-3">🎯 Key Insights</h3>
        <ul className="text-lg leading-relaxed space-y-3">
          <li>✓ Both methods compute the same value of e = {formatValue(Math.E)}</li>
          <li>✓ Taylor series converges much faster (exponentially vs linearly)</li>
          <li>✓ This means Taylor achieves higher accuracy using fewer terms</li>
          <li>✓ Runtime grows with n due to more complex calculations</li>
          <li>✓ Despite higher complexity, Taylor's accuracy gain justifies the computational cost</li>
          <li>✓ This is why Taylor series powers calculators, graphics engines, and scientific computing</li>
        </ul>
      </div>
    </section>
  );
}

