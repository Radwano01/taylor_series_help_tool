export default function ComparisonSection() {
  return (
    <section className="section-container bg-white">
      <h2 className="section-title">Before vs After Taylor Series</h2>
      <p className="section-subtitle">
        How Taylor series transforms complex mathematics into fast, simple computation.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Before */}
        <div className="card border-3 border-red-300 bg-red-50">
          <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <span className="text-3xl">❌</span> Without Taylor Series
          </h3>

          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4 border border-red-200">
              <p className="font-semibold text-slate-900 mb-2">Complex Calculations</p>
              <p className="text-sm text-slate-600">
                Computing sin(x), cos(x), or e^x requires complex algorithms with many steps
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 border border-red-200">
              <p className="font-semibold text-slate-900 mb-2">⏱️ Slow</p>
              <p className="text-sm text-slate-600">
                Each computation takes significant CPU time, especially in real-time systems
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 border border-red-200">
              <p className="font-semibold text-slate-900 mb-2">No Clear Pattern</p>
              <p className="text-sm text-slate-600">
                Different functions require completely different calculation methods
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 border border-red-200">
              <p className="font-semibold text-slate-900 mb-2">Hard to Approximate</p>
              <p className="text-sm text-slate-600">
                Difficult to trade accuracy for speed when needed
              </p>
            </div>
          </div>
        </div>

        {/* After */}
        <div className="card border-3 border-emerald-300 bg-emerald-50">
          <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <span className="text-3xl">✅</span> With Taylor Series
          </h3>

          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4 border border-emerald-200">
              <p className="font-semibold text-slate-900 mb-2">Just Polynomials</p>
              <p className="text-sm text-slate-600">
                Everything reduces to simple polynomial evaluation - just addition and multiplication
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 border border-emerald-200">
              <p className="font-semibold text-slate-900 mb-2">⚡ Fast</p>
              <p className="text-sm text-slate-600">
                Computers can evaluate polynomials extremely quickly, ideal for real-time systems
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 border border-emerald-200">
              <p className="font-semibold text-slate-900 mb-2">Universal Method</p>
              <p className="text-sm text-slate-600">
                Same general approach works for sin, cos, e^x, and many other functions
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 border border-emerald-200">
              <p className="font-semibold text-slate-900 mb-2">Flexible Accuracy</p>
              <p className="text-sm text-slate-600">
                Add or remove terms to balance between speed and precision as needed
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Key takeaway */}
      <div className="mt-12 bg-gradient-to-r from-sky-500 to-sky-600 rounded-xl p-8 text-white">
        <h3 className="text-2xl font-bold mb-3">🎯 Key Takeaway</h3>
        <p className="text-lg leading-relaxed">
          Taylor series transforms "hard to compute" functions into "easy to compute" polynomials. This is why it's used everywhere in software: graphics engines, calculators, scientific simulations, and game physics all rely on this fundamental idea.
        </p>
      </div>
    </section>
  );
}
