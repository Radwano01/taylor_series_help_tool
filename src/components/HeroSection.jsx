import { useState } from 'react';

export default function HeroSection({ scrollToVisualizer }) {
  const [showFormula, setShowFormula] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50 flex items-center justify-center px-6 pt-20">
      <div className="text-center max-w-4xl animate-slideUp">
        <div className="mb-8">
          <div className="inline-block px-4 py-2 bg-sky-100 rounded-full text-sky-700 font-semibold text-sm mb-6">
            🚀 Interactive Learning Tool
          </div>
        </div>

        <h1 className="text-6xl md:text-7xl font-bold text-slate-900 mb-6 leading-tight">
          Taylor Series <span className="bg-gradient-to-r from-sky-500 to-sky-700 bg-clip-text text-transparent">Visualizer</span>
        </h1>

        <p className="text-ml md:text-2xl text-slate-600 mb-8 leading-relaxed max-w-3xl mx-auto">
          Designed By [Rıdvan Rahmun Elbekri | 251504855] for Educational Software Engineering Course
        </p>

        <div className="space-y-6 mb-12">
          <p className="text-lg text-slate-700 leading-relaxed max-w-2xl mx-auto">
            Discover how <span className="font-semibold text-sky-600">complex functions</span> can be approximated using <span className="font-semibold text-sky-600">simple polynomials</span>. Understand the power of Taylor series in games, simulations, and real-time systems.
          </p>

          <div className="bg-white rounded-xl p-8 shadow-lg border border-slate-200 max-w-2xl mx-auto">
            <p className="text-sm text-slate-600 mb-4 font-medium">Taylor Series Formula:</p>
            <div className="math-formula text-center text-2xl py-4 bg-sky-50 rounded-lg border border-sky-200">
              f(x) = Σ <span className="text-lg">fⁿ(a)</span> / n! · (x - a)ⁿ
            </div>
            <p className="text-xs text-slate-500 mt-4">
              More terms in the sum = Better approximation
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button onClick={scrollToVisualizer} className="btn-primary">
            Explore Visualization ↓
          </button>
          <a href="#what-is" className="btn-secondary">
            Learn More
          </a>
        </div>

        {/* Animated visual */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="card p-6 text-center hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-2">⚡</div>
            <p className="font-semibold text-slate-900 mb-2">Speed</p>
            <p className="text-sm text-slate-600">Polynomials compute faster than exact functions</p>
          </div>
          <div className="card p-6 text-center hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-2">🎯</div>
            <p className="font-semibold text-slate-900 mb-2">Accuracy</p>
            <p className="text-sm text-slate-600">More terms = Better approximation</p>
          </div>
          <div className="card p-6 text-center hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-2">🔧</div>
            <p className="font-semibold text-slate-900 mb-2">Flexibility</p>
            <p className="text-sm text-slate-600">Adjust precision based on needs</p>
          </div>
        </div>
      </div>
    </div>
  );
}
