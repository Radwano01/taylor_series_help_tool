import { useState, useEffect } from 'react';
import { exactFunction, taylorApproximation } from '../utils/taylor';

export default function GamingDemo() {
  const [viewMode, setViewMode] = useState('compare'); // 'exact', 'taylor', 'compare'
  const [terms, setTerms] = useState(4);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [time, setTime] = useState(0);
  const [ballPositions, setBallPositions] = useState({ exact: null, taylor: null, traditional: null });
  const [showMarkers, setShowMarkers] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [showCostOverlay, setShowCostOverlay] = useState(true);

  // Compute accuracy and cost metrics
  const testX = Math.PI / 4;
  const exactVal = Math.sin(testX);
  const taylorVal = taylorApproximation('sin', testX, 0, terms);
  const accuracyPercent = Math.round(100 - Math.abs((exactVal - taylorVal) / exactVal) * 100);
  const costReduction = Math.round(((8 - terms) / 8) * 100);

  // Compute e values for different methods
  const exactE = Math.exp(1);
  const taylorE = taylorApproximation('exp', 1, 0, terms);
  const traditionalE = Math.exp(1); // Traditional also gets exact e (simplified)
  const taylorEError = Math.abs(exactE - taylorE);
  const taylorEErrorPercent = ((taylorEError / exactE) * 100).toFixed(4);

  // Animation loop
  useEffect(() => {
    let animationFrameId;
    let currentTime = 0;

    const animate = () => {
      currentTime = (currentTime + 0.05 * animationSpeed) % (2 * Math.PI);
      setTime(currentTime);

      // Exact sine position
      const exactY = Math.sin(currentTime) * 40;
      const exactPos = {
        x: (currentTime / (2 * Math.PI)) * 100,
        y: exactY,
      };

      // Taylor approximation position
      const taylorY = taylorApproximation('sin', currentTime, 0, terms) * 40;
      const taylorPos = {
        x: (currentTime / (2 * Math.PI)) * 100,
        y: taylorY,
      };

      // Traditional method (simplified: slower update, sampled at intervals)
      const sampleInterval = Math.ceil(8 / terms); // Fewer terms = less frequent updates
      const sampledX = Math.floor(currentTime / sampleInterval) * sampleInterval;
      const traditionalY = Math.sin(sampledX) * 40;
      const traditionalPos = {
        x: (sampledX / (2 * Math.PI)) * 100,
        y: traditionalY,
      };

      setBallPositions({
        exact: exactPos,
        taylor: taylorPos,
        traditional: traditionalPos,
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [animationSpeed, terms]);

  // Generate wave paths
  const generateWavePath = (type) => {
    const points = [];
    for (let x = 0; x <= 800; x += 6) {
      const t = (x / 800) * 2 * Math.PI;
      let y;

      if (type === 'exact') {
        y = Math.sin(t) * 40;
      } else if (type === 'traditional') {
        // Traditional: sampled/stepped
        const sampleInterval = Math.ceil(8 / terms);
        const sampledT = Math.floor(t / sampleInterval) * sampleInterval;
        y = Math.sin(sampledT) * 40;
      } else {
        // Taylor
        let approx = 0;
        for (let n = 0; n < terms; n++) {
          approx += (Math.pow(-1, n) * Math.pow(t, 2 * n + 1)) / factorial(2 * n + 1);
        }
        y = approx * 40;
      }

      points.push(`${x},${150 - y}`);
    }
    return `M${points.join(' L')}`;
  };

  return (
    <section className="section-container bg-white">
      <h2 className="section-title">🎮 Gaming Motion Demo</h2>
      <p className="section-subtitle">
        Real-time comparison of exact sine function vs Taylor polynomial approximation in motion animation.
      </p>

      {/* Value of e comparison cards */}
      <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Exact e */}
        <div className="card bg-gradient-to-br from-sky-50 to-sky-100 border-2 border-sky-400">
          <p className="text-xs font-semibold text-sky-700 mb-2 uppercase tracking-wide">Exact Value</p>
          <p className="text-3xl font-bold text-sky-600 font-mono">{exactE.toFixed(6)}</p>
          <p className="text-xs text-sky-600 mt-1">e¹ computed exactly</p>
        </div>

        {/* Traditional e */}
        <div className="card bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-400">
          <p className="text-xs font-semibold text-orange-700 mb-2 uppercase tracking-wide">Traditional Method</p>
          <p className="text-3xl font-bold text-orange-600 font-mono">{traditionalE.toFixed(6)}</p>
          <p className="text-xs text-orange-600 mt-1">Computational approach</p>
        </div>

        {/* Taylor e */}
        <div className="card bg-gradient-to-br from-emerald-50 to-emerald-100 border-2 border-emerald-400">
          <p className="text-xs font-semibold text-emerald-700 mb-2 uppercase tracking-wide">Taylor Series ({terms} terms)</p>
          <p className="text-3xl font-bold text-emerald-600 font-mono">{taylorE.toFixed(6)}</p>
          <p className="text-xs text-emerald-600 mt-1">Error: {taylorEError.toFixed(6)} ({taylorEErrorPercent}%)</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Animation Graph */}
        <div className="lg:col-span-3">
          <div className="card">
            <h3 className="font-bold text-lg text-slate-900 mb-4">Wave Motion Visualization</h3>

            {/* SVG Canvas with enhanced visuals */}
            <div className="w-full bg-gradient-to-br from-slate-50 to-blue-50 rounded-lg border-2 border-slate-300 overflow-hidden shadow-md" style={{ height: '400px' }}>
              <svg width="100%" height="100%" viewBox="0 0 800 300">
                {/* Grid lines */}
                <defs>
                  <pattern id="grid" width="100" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 100 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                  </pattern>
                </defs>

                {/* Grid background */}
                <rect width="800" height="300" fill="url(#grid)" />

                {/* Center baseline (x-axis) */}
                <line x1="0" y1="150" x2="800" y2="150" stroke="#94a3b8" strokeWidth="2" />

                {/* Y-axis */}
                <line x1="20" y1="50" x2="20" y2="250" stroke="#64748b" strokeWidth="2" />

                {/* Axis labels */}
                {showLabels && (
                  <>
                    {/* Y-axis ticks and labels */}
                    <line x1="15" y1="110" x2="25" y2="110" stroke="#64748b" strokeWidth="1" />
                    <text x="8" y="115" fontSize="10" fill="#64748b" textAnchor="end">
                      1
                    </text>
                    <line x1="15" y1="150" x2="25" y2="150" stroke="#64748b" strokeWidth="1" />
                    <text x="8" y="155" fontSize="10" fill="#64748b" textAnchor="end">
                      0
                    </text>
                    <line x1="15" y1="190" x2="25" y2="190" stroke="#64748b" strokeWidth="1" />
                    <text x="8" y="195" fontSize="10" fill="#64748b" textAnchor="end">
                      -1
                    </text>

                    {/* X-axis ticks and labels */}
                    <line x1="150" y1="148" x2="150" y2="152" stroke="#64748b" strokeWidth="1" />
                    <text x="150" y="165" fontSize="10" fill="#64748b" textAnchor="middle">
                      π/2
                    </text>
                    <line x1="300" y1="148" x2="300" y2="152" stroke="#64748b" strokeWidth="1" />
                    <text x="300" y="165" fontSize="10" fill="#64748b" textAnchor="middle">
                      π
                    </text>
                    <line x1="450" y1="148" x2="450" y2="152" stroke="#64748b" strokeWidth="1" />
                    <text x="450" y="165" fontSize="10" fill="#64748b" textAnchor="middle">
                      3π/2
                    </text>
                    <line x1="600" y1="148" x2="600" y2="152" stroke="#64748b" strokeWidth="1" />
                    <text x="600" y="165" fontSize="10" fill="#64748b" textAnchor="middle">
                      2π
                    </text>
                  </>
                )}

                {/* Wave paths - shown in compare mode or selected mode */}
                {(viewMode === 'compare' || viewMode === 'exact') && (
                  <path
                    d={generateWavePath('exact')}
                    fill="none"
                    stroke="#0ea5e9"
                    strokeWidth="3"
                    opacity="0.9"
                  />
                )}

                {(viewMode === 'compare' || viewMode === 'taylor') && (
                  <path
                    d={generateWavePath('taylor')}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                    opacity="0.85"
                  />
                )}

                {viewMode === 'compare' && (
                  <path
                    d={generateWavePath('traditional')}
                    fill="none"
                    stroke="#f97316"
                    strokeWidth="2"
                    strokeDasharray="3 2"
                    opacity="0.7"
                  />
                )}

                {/* Animated markers and labels */}
                {showMarkers && (
                  <>
                    {/* Exact sine marker */}
                    {(viewMode === 'compare' || viewMode === 'exact') && ballPositions.exact && (
                      <g>
                        <circle
                          cx={(ballPositions.exact.x / 100) * 800}
                          cy={150 - ballPositions.exact.y}
                          r="8"
                          fill="#0ea5e9"
                          opacity="0.95"
                        />
                        <circle
                          cx={(ballPositions.exact.x / 100) * 800}
                          cy={150 - ballPositions.exact.y}
                          r="14"
                          fill="none"
                          stroke="#0ea5e9"
                          strokeWidth="1.5"
                          opacity="0.3"
                        />
                        {showLabels && (
                          <text
                            x={(ballPositions.exact.x / 100) * 800}
                            y={150 - ballPositions.exact.y - 20}
                            fontSize="11"
                            fill="#0ea5e9"
                            fontWeight="bold"
                            textAnchor="middle"
                          >
                            Exact
                          </text>
                        )}
                      </g>
                    )}

                    {/* Taylor approximation marker */}
                    {(viewMode === 'compare' || viewMode === 'taylor') && ballPositions.taylor && (
                      <g>
                        <circle
                          cx={(ballPositions.taylor.x / 100) * 800}
                          cy={150 - ballPositions.taylor.y}
                          r="7"
                          fill="#10b981"
                          opacity="0.9"
                        />
                        <circle
                          cx={(ballPositions.taylor.x / 100) * 800}
                          cy={150 - ballPositions.taylor.y}
                          r="13"
                          fill="none"
                          stroke="#10b981"
                          strokeWidth="1.5"
                          opacity="0.3"
                        />
                        {showLabels && (
                          <text
                            x={(ballPositions.taylor.x / 100) * 800}
                            y={150 - ballPositions.taylor.y + 25}
                            fontSize="11"
                            fill="#10b981"
                            fontWeight="bold"
                            textAnchor="middle"
                          >
                            Taylor
                          </text>
                        )}
                      </g>
                    )}

                    {/* Traditional marker */}
                    {viewMode === 'compare' && ballPositions.traditional && (
                      <g>
                        <circle
                          cx={(ballPositions.traditional.x / 100) * 800}
                          cy={150 - ballPositions.traditional.y}
                          r="6"
                          fill="#f97316"
                          opacity="0.85"
                        />
                        <circle
                          cx={(ballPositions.traditional.x / 100) * 800}
                          cy={150 - ballPositions.traditional.y}
                          r="11"
                          fill="none"
                          stroke="#f97316"
                          strokeWidth="1"
                          opacity="0.3"
                        />
                        {showLabels && (
                          <text
                            x={(ballPositions.traditional.x / 100) * 800}
                            y={150 - ballPositions.traditional.y - 20}
                            fontSize="10"
                            fill="#f97316"
                            fontWeight="bold"
                            textAnchor="middle"
                          >
                            Traditional
                          </text>
                        )}
                      </g>
                    )}
                  </>
                )}

                {/* Cost overlay annotation */}
                {showCostOverlay && viewMode === 'compare' && (
                  <g>
                    {/* Blue zone - exact (high cost) */}
                    <rect x="650" y="30" width="140" height="28" fill="#0ea5e9" opacity="0.1" rx="4" />
                    <text x="720" y="50" fontSize="11" fill="#0284c7" fontWeight="bold" textAnchor="middle">
                      ⚙️ High Cost
                    </text>

                    {/* Green zone - taylor (lower cost) */}
                    <rect x="650" y="70" width="140" height="28" fill="#10b981" opacity="0.1" rx="4" />
                    <text x="720" y="90" fontSize="11" fill="#059669" fontWeight="bold" textAnchor="middle">
                      ⚡ Lower Cost
                    </text>
                  </g>
                )}

                {/* Legend */}
                <g>
                  <rect x="20" y="20" width="200" height="105" fill="white" opacity="0.95" rx="5" stroke="#cbd5e1" strokeWidth="1" />

                  {(viewMode === 'compare' || viewMode === 'exact') && (
                    <>
                      <line x1="30" y1="35" x2="50" y2="35" stroke="#0ea5e9" strokeWidth="3" />
                      <text x="60" y="40" fontSize="12" fill="#1e293b" fontWeight="600">
                        Exact sin(x)
                      </text>
                    </>
                  )}

                  {(viewMode === 'compare' || viewMode === 'taylor') && (
                    <>
                      <line x1="30" y1="56" x2="50" y2="56" stroke="#10b981" strokeWidth="2.5" strokeDasharray="6 4" />
                      <text x="60" y="61" fontSize="12" fill="#1e293b" fontWeight="600">
                        Taylor approx
                      </text>
                    </>
                  )}

                  {viewMode === 'compare' && (
                    <>
                      <line x1="30" y1="77" x2="50" y2="77" stroke="#f97316" strokeWidth="2" strokeDasharray="3 2" />
                      <text x="60" y="82" fontSize="12" fill="#1e293b" fontWeight="600">
                        Traditional
                      </text>
                    </>
                  )}

                  <text x="30" y="111" fontSize="11" fill="#64748b" fontStyle="italic">
                    {viewMode === 'compare'
                      ? 'Overlapping lines = Better approximation'
                      : viewMode === 'exact'
                      ? 'Ideal accuracy (higher computation cost)'
                      : 'Faster computation, accuracy ↑ with more terms'}
                  </text>
                </g>
              </svg>
            </div>

            {/* Graph info text */}
            <div className="mt-4 p-3 bg-sky-50 rounded-lg border border-sky-200">
              <p className="text-sm text-slate-700 leading-relaxed">
                <strong>💡 What you're seeing:</strong> The <strong className="text-sky-600">blue line</strong> is the true sine wave. The{' '}
                <strong className="text-emerald-600">green dashed line</strong> is the Taylor polynomial approximation. With more terms, they overlap more closely. In
                {viewMode === 'compare' && (
                  <>
                    {' '}
                    compare mode, the <strong className="text-orange-600">orange line</strong> shows a traditional simplified interpolation method.
                  </>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Right Control Panel */}
        <div className="space-y-4">
          {/* View Mode Selector */}
          <div className="card">
            <h3 className="font-bold text-sm text-slate-900 mb-3">View Mode</h3>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('exact')}
                className={`w-full text-left py-2 px-3 rounded-lg font-semibold text-sm transition-all ${
                  viewMode === 'exact' ? 'bg-sky-500 text-white shadow-md' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                📍 Exact Only
              </button>
              <button
                onClick={() => setViewMode('taylor')}
                className={`w-full text-left py-2 px-3 rounded-lg font-semibold text-sm transition-all ${
                  viewMode === 'taylor' ? 'bg-emerald-500 text-white shadow-md' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                📐 Taylor Only
              </button>
              <button
                onClick={() => setViewMode('compare')}
                className={`w-full text-left py-2 px-3 rounded-lg font-semibold text-sm transition-all ${
                  viewMode === 'compare' ? 'bg-purple-500 text-white shadow-md' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                🔄 Compare All
              </button>
            </div>
          </div>

          {/* Terms Slider */}
          <div className="card">
            <label className="label flex justify-between">
              <span className="font-semibold">Taylor Terms</span>
              <span className="text-emerald-600 font-bold">{terms}</span>
            </label>
            <input
              type="range"
              min="1"
              max="8"
              value={terms}
              onChange={(e) => setTerms(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500 mt-2"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-2">
              <span>1 term</span>
              <span>8 terms</span>
            </div>
          </div>

          {/* Animation Speed */}
          <div className="card">
            <label className="label flex justify-between">
              <span className="font-semibold">Speed</span>
              <span className="text-blue-600 font-bold">{animationSpeed.toFixed(1)}x</span>
            </label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.25"
              value={animationSpeed}
              onChange={(e) => setAnimationSpeed(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-500 mt-2"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-2">
              <span>Slow</span>
              <span>Fast</span>
            </div>
          </div>

          {/* Visualization Toggles */}
          <div className="card">
            <p className="font-semibold text-sm text-slate-900 mb-3">Show</p>
            <label className="flex items-center gap-2 cursor-pointer mb-2">
              <input
                type="checkbox"
                checked={showMarkers}
                onChange={(e) => setShowMarkers(e.target.checked)}
                className="w-4 h-4 rounded"
              />
              <span className="text-sm text-slate-700">Markers</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer mb-2">
              <input type="checkbox" checked={showLabels} onChange={(e) => setShowLabels(e.target.checked)} className="w-4 h-4 rounded" />
              <span className="text-sm text-slate-700">Labels</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showCostOverlay}
                onChange={(e) => setShowCostOverlay(e.target.checked)}
                className="w-4 h-4 rounded"
              />
              <span className="text-sm text-slate-700">Cost Info</span>
            </label>
          </div>

          {/* Computation Cost Panel */}
          <div className="card bg-gradient-to-br from-slate-50 to-slate-100 border-2 border-slate-300">
            <h4 className="font-bold text-sm text-slate-900 mb-4">⚡ Computation Cost</h4>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-700 font-medium">Exact Method</span>
                <span className="text-xs font-bold text-red-600">HIGH</span>
              </div>
              <div className="w-full bg-slate-200 rounded h-2">
                <div className="bg-red-500 h-2 rounded" style={{ width: '100%' }} />
              </div>

              <div className="flex justify-between items-center mt-4">
                <span className="text-xs text-slate-700 font-medium">Taylor ({terms} terms)</span>
                <span className="text-xs font-bold text-emerald-600">{costReduction}% SAVED</span>
              </div>
              <div className="w-full bg-slate-200 rounded h-2">
                <div className="bg-emerald-500 h-2 rounded" style={{ width: `${100 - costReduction}%` }} />
              </div>

              <div className="mt-4 pt-3 border-t border-slate-300">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-slate-700 font-medium">Accuracy</span>
                  <span className="text-xs font-bold text-blue-600">{accuracyPercent}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded h-2">
                  <div className="bg-blue-500 h-2 rounded" style={{ width: `${accuracyPercent}%` }} />
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-300 bg-white bg-opacity-50 px-2 py-2 rounded">
                <div className="text-center">
                  <p className="text-xs text-slate-600 font-medium mb-1">Euler's Number</p>
                  <p className="text-lg font-bold text-purple-600 font-mono">e ≈ {Math.E.toFixed(6)}</p>
                  <p className="text-xs text-slate-500 mt-1">Key in exponential & Taylor series</p>
                </div>
              </div>
            </div>
          </div>

          {/* Educational Tips */}
          <div className="card bg-amber-50 border-2 border-amber-300">
            <p className="text-xs font-semibold text-amber-900 mb-2">💬 Pro Tip</p>
            <p className="text-xs text-amber-900 leading-relaxed">
              {terms <= 2
                ? 'Very few terms = fast computation but low accuracy. Great for performance-critical code.'
                : terms <= 4
                ? 'Balanced approach: good accuracy with reasonable computation cost.'
                : 'Many terms = slower computation but near-perfect accuracy. Use when precision matters most.'}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Educational Section */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card bg-blue-50 border-l-4 border-blue-500">
          <h4 className="font-bold text-slate-900 mb-2">📊 Why Taylor Approximations Matter in Games</h4>
          <ul className="text-sm text-slate-700 space-y-1 list-disc list-inside">
            <li>Trigonometric functions (sin, cos) are expensive to compute</li>
            <li>Games need thousands of calculations per frame</li>
            <li>Taylor polynomials are much faster, especially with few terms</li>
            <li>Modern CPUs can render perfectly smooth motion with 3-5 term approximations</li>
            <li>Savings compound across millions of calculations</li>
          </ul>
        </div>

        <div className="card bg-emerald-50 border-l-4 border-emerald-500">
          <h4 className="font-bold text-slate-900 mb-2">🎯 Practical Performance Example</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>
              <strong>Exact sin(x):</strong> ~60-100 CPU cycles
            </li>
            <li>
              <strong>Taylor 3 terms:</strong> ~15-20 CPU cycles
            </li>
            <li>
              <strong>Speedup:</strong> <strong className="text-emerald-600">4-6x faster</strong>
            </li>
            <li className="mt-2 text-xs italic">At 1000 calculations per frame: 60-100 ms → 10-20 ms saved</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

// Helper function
function factorial(n) {
  if (n <= 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}
