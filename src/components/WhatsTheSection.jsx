export default function WhatsTheSection() {
  const concepts = [
    {
      title: 'Complex Functions → Polynomials',
      description: 'Taylor series converts tricky functions like sin(x), cos(x), e^x into simple polynomial expressions that are easy to compute.',
      icon: '🔄',
      color: 'from-sky-400 to-sky-600',
    },
    {
      title: 'Based on Derivatives',
      description: 'The series uses derivatives of a function at a specific point to build a polynomial that matches nearby behavior.',
      icon: '📊',
      color: 'from-blue-400 to-blue-600',
    },
    {
      title: 'Accuracy Improves with Terms',
      description: 'Adding more terms to the polynomial makes it match the original function more closely over a wider range.',
      icon: '📈',
      color: 'from-cyan-400 to-cyan-600',
    },
  ];

  return (
    <section id="what-is" className="section-container bg-gradient-to-b from-white to-slate-50">
      <h2 className="section-title">What is Taylor Series?</h2>
      <p className="section-subtitle">
        A mathematical tool that approximates complex functions using simple polynomials.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {concepts.map((concept, idx) => (
          <div key={idx} className="card-hover group">
            <div className={`inline-block text-4xl mb-4 p-3 bg-gradient-to-br ${concept.color} bg-clip-text text-transparent`}>
              {concept.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-sky-600 transition-colors">
              {concept.title}
            </h3>
            <p className="text-slate-600 leading-relaxed">
              {concept.description}
            </p>
          </div>
        ))}
      </div>

      {/* Key insight */}
      <div className="bg-gradient-to-r from-sky-100 to-blue-100 rounded-xl p-8 border-2 border-sky-200">
        <h3 className="text-2xl font-bold text-slate-900 mb-4">🎯 Key Insight</h3>
        <p className="text-lg text-slate-700 leading-relaxed">
          Instead of computing sin(x) or e^x directly (which requires complex math), we can use a polynomial approximation that's much faster to calculate. The trade-off: near the expansion point, it's very accurate; far from it, less so. But we can always add more terms for better accuracy!
        </p>
      </div>
    </section>
  );
}
