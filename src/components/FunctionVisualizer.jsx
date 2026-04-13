import { useState, useRef } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import {
  exactFunction,
  taylorApproximation,
  calculateError,
  generateGraphData,
  getPercentageError,
  getTaylorTerms,
} from '../utils/taylor';

export default function FunctionVisualizer() {
  const [functionType, setFunctionType] = useState('exp');
  const [xValue, setXValue] = useState(1);
  const [terms, setTerms] = useState(5);
  const [a, setA] = useState(0);
  const [showTips, setShowTips] = useState(false);
  const visualizerRef = useRef(null);

  const exact = exactFunction(functionType, xValue);
  const taylor = taylorApproximation(functionType, xValue, a, terms);
  const error = calculateError(exact, taylor);
  const percentError = getPercentageError(exact, taylor);
  const graphData = generateGraphData(functionType, terms, a);
  const polynomialTerms = getTaylorTerms(functionType, terms, a);

  const getFunctionLabel = () => {
    const labels = { exp: 'e^x', sin: 'sin(x)', cos: 'cos(x)' };
    return labels[functionType] || '';
  };

  const handleReset = () => {
    setFunctionType('exp');
    setXValue(1);
    setTerms(5);
    setA(0);
  };

  return (
    <section ref={visualizerRef} id="visualizer" className="section-container bg-white">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h2 className="section-title">Interactive Function Visualizer</h2>
          <p className="section-subtitle">
            Adjust the controls and watch the Taylor approximation adapt in real-time. Compare exact functions with their polynomial approximations.
          </p>
        </div>
        <button
          onClick={() => setShowTips(!showTips)}
          className="btn-secondary mt-2 whitespace-nowrap"
        >
          {showTips ? '✕ Hide Tips' : '? Show Tips'}
        </button>
      </div>

      {/* Tips Section */}
      {showTips && (
        <div className="bg-blue-50 border-l-4 border-sky-500 rounded-lg p-6 mb-12 animate-slideDown">
          <h3 className="font-bold text-lg text-slate-900 mb-3">💡 How to Use This Tool</h3>
          <ol className="space-y-2 text-slate-700 text-sm">
            <li><strong>1. Select a function</strong> – Choose between e^x, sin(x), or cos(x)</li>
            <li><strong>2. Set x value</strong> – This is the point where you want to calculate the function</li>
            <li><strong>3. Adjust terms slider</strong> – More terms = more accurate but slightly slower</li>
            <li><strong>4. Observe the graph</strong> – Blue line is exact, green dashed line is the approximation</li>
            <li><strong>5. Check the error</strong> – If lines overlap, accuracy is good!</li>
          </ol>
          <p className="text-xs text-slate-600 mt-4 pt-4 border-t border-blue-200">
            💾 <strong>Pro tip:</strong> Try starting with few terms (1-2), then increase to see how approximation improves.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Controls */}
        <div className="lg:col-span-1 space-y-6">
          <div className="card">
            <h3 className="font-bold text-lg text-slate-900 mb-6 flex items-center gap-2">
              ⚙️ Controls
            </h3>

            {/* Function selector */}
            <div className="mb-6">
              <label className="label">Select Function</label>
              <select
                value={functionType}
                onChange={(e) => setFunctionType(e.target.value)}
                className="w-full input-field"
              >
                <option value="exp">e^x (Exponential)</option>
                <option value="sin">sin(x) (Sine)</option>
                <option value="cos">cos(x) (Cosine)</option>
              </select>
              <p className="text-xs text-slate-500 mt-2">
                📍 Choose which mathematical function to visualize and approximate.
              </p>
            </div>

            {/* X value */}
            <div className="mb-6">
              <label className="label">Evaluate at x</label>
              <input
                type="number"
                value={xValue}
                onChange={(e) => setXValue(parseFloat(e.target.value) || 0)}
                className="w-full input-field"
                step="0.1"
              />
              <p className="text-xs text-slate-500 mt-2">
                📍 The point where you want to see the calculated values. Try: 0, 1, 2, -1
              </p>
            </div>

            {/* Number of terms */}
            <div className="mb-6">
              <label className="label flex justify-between">
                <span>Number of Terms</span>
                <span className="text-sky-600 font-bold">{terms}</span>
              </label>
              <input
                type="range"
                min="1"
                max="20"
                value={terms}
                onChange={(e) => setTerms(parseInt(e.target.value))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-500"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>1 (fast)</span>
                <span>20 (accurate)</span>
              </div>
              <div className="mt-3 flex gap-2">
                {terms <= 2 && (
                  <span className="badge badge-orange text-xs">Low accuracy</span>
                )}
                {terms > 2 && terms <= 5 && (
                  <span className="badge badge-green text-xs">Good balance</span>
                )}
                {terms > 5 && (
                  <span className="badge badge-blue text-xs">High accuracy</span>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-3">
                🎯 <strong>Key insight:</strong> More terms = better approximation over a wider range. This is the most important control!
              </p>
            </div>

            {/* Expansion point */}
            <div className="mb-6">
              <label className="label">Expansion Point (a)</label>
              <input
                type="number"
                value={a}
                onChange={(e) => setA(parseFloat(e.target.value) || 0)}
                className="w-full input-field"
                step="0.1"
              />
              <p className="text-xs text-slate-500 mt-2">
                📍 Taylor series is built around this point.
              </p>
              <div className="mt-3 bg-yellow-50 rounded p-3 border border-yellow-200">
                <p className="text-xs font-semibold text-yellow-900">⚡ Remember:</p>
                <p className="text-xs text-yellow-800">
                  Accuracy is best when <strong>x is close to a</strong>. Try setting x ≈ a to see!
                </p>
              </div>
            </div>

            <button onClick={handleReset} className="w-full btn-secondary">
              🔄 Reset to Defaults
            </button>
          </div>

          {/* Values display */}
          <div className="card space-y-3">
            <h3 className="font-bold text-slate-900 mb-4">Values at x = {xValue}</h3>

            <div>
              <p className="text-xs text-slate-600 font-medium mb-1">Exact Value</p>
              <p className="text-2xl font-bold text-sky-600 font-mono">{exact.toFixed(6)}</p>
              <p className="text-xs text-slate-500 mt-1">✓ The true mathematical result</p>
            </div>

            <div className="border-t border-slate-200 pt-3">
              <p className="text-xs text-slate-600 font-medium mb-1">Taylor Approximation</p>
              <p className="text-2xl font-bold text-emerald-600 font-mono">{taylor.toFixed(6)}</p>
              <p className="text-xs text-slate-500 mt-1">≈ What the computer calculates fast</p>
            </div>

            <div className="border-t border-slate-200 pt-3">
              <p className="text-xs text-slate-600 font-medium mb-1">Absolute Error</p>
              <p className="text-2xl font-bold text-orange-600 font-mono">{error.toFixed(6)}</p>
              <p className="text-xs text-slate-500 mt-1">
                {percentError}% of exact value
                {percentError < 0.1 && ' ⭐ Excellent!'}
                {percentError >= 0.1 && percentError < 1 && ' ✓ Very good'}
                {percentError >= 1 && percentError < 10 && ' ○ Acceptable'}
                {percentError >= 10 && ' ⚠ High error'}
              </p>
            </div>
          </div>
        </div>

        {/* Graph */}
        <div className="lg:col-span-2">
          <div className="card h-full">
            <h3 className="font-bold text-lg text-slate-900 mb-4">Graph Visualization</h3>
            <p className="text-sm text-slate-600 mb-4">
              <strong>📊 How to read:</strong> If lines overlap → good approximation | If apart → add more terms or adjust x
            </p>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={graphData} key={`chart-${functionType}-${terms}-${a}`}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="x" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                  }}
                  formatter={(value) => value.toFixed(4)}
                  labelStyle={{ color: '#1e293b' }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="exact"
                  stroke="#0ea5e9"
                  dot={false}
                  strokeWidth={2.5}
                  name={`Exact: ${getFunctionLabel()}`}
                  isAnimationActive={true}
                />
                <Line
                  type="monotone"
                  dataKey="taylor"
                  stroke="#10b981"
                  dot={false}
                  strokeWidth={2.5}
                  strokeDasharray="5 5"
                  name={`Taylor (${terms} terms)`}
                  isAnimationActive={true}
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-4 h-1 bg-sky-500"></div>
                <p className="text-xs text-slate-600">Blue line = Exact function (true mathematical result)</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-1 bg-emerald-500" style={{ backgroundImage: 'repeating-linear-gradient(90deg, #10b981 0px, #10b981 5px, transparent 5px, transparent 10px)' }}></div>
                <p className="text-xs text-slate-600">Green dashed line = Taylor polynomial (fast approximation)</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Polynomial display */}
      <div className="card mb-6">
        <h3 className="font-bold text-lg text-slate-900 mb-4">Current Polynomial (a = {a})</h3>
        <div className="bg-sky-50 rounded-lg p-6 border border-sky-200 mb-4">
          <div className="font-mono text-slate-900 text-center mb-4">
            <span className="font-bold text-lg">P</span>
            <sub className="text-base">{terms}</sub>
            <span className="font-bold">(x) = </span>
          </div>
          <div className="flex flex-wrap justify-center gap-2 font-medium text-slate-900 break-words">
            {polynomialTerms.map((term, idx) => (
              <span key={idx}>
                {idx > 0 && <span className="text-sky-600"> + </span>}
                <span>{term}</span>
              </span>
            ))}
          </div>
        </div>
        <p className="text-sm text-slate-600">
          📝 This formula shows exactly what the computer calculates. As you increase terms, more pieces are added to this polynomial.
        </p>
      </div>

      {/* Key learning points */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card bg-blue-50 border-l-4 border-sky-500">
          <h4 className="font-bold text-slate-900 mb-2">🎯 What You're Learning</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>✓ How polynomials approximate complex functions</li>
            <li>✓ Why more terms improve accuracy</li>
            <li>✓ How engineers balance speed vs accuracy</li>
          </ul>
        </div>
        <div className="card bg-green-50 border-l-4 border-emerald-500">
          <h4 className="font-bold text-slate-900 mb-2">🔍 Try This Challenge</h4>
          <p className="text-sm text-slate-700">
            Start with 1 term and gradually increase to 20. Watch how the error decreases. What's the minimum number of terms you need for good accuracy?
          </p>
        </div>
      </div>
    </section>
  );
}
