export default function ApplicationsSection() {
  const applications = [
    {
      icon: '🎮',
      title: 'Game Development',
      description: 'Physics simulations, character animations, and camera movements use Taylor approximations to calculate trigonometric functions rapidly for 60+ FPS performance.',
      color: 'from-purple-400 to-purple-600',
    },
    {
      icon: '🔬',
      title: 'Scientific Simulations',
      description: 'Weather modeling, molecular dynamics, and other scientific computations rely on Taylor series to solve differential equations efficiently.',
      color: 'from-blue-400 to-blue-600',
    },
    {
      icon: '📱',
      title: 'Calculators & Software',
      description: 'Every programming language (Python, C++, Java) implements sin(), cos(), exp() using Taylor series approximations in their math libraries.',
      color: 'from-sky-400 to-sky-600',
    },
    {
      icon: '🖼️',
      title: 'Graphics & Vision',
      description: 'Computer graphics systems use Taylor series for lighting calculations, 3D transformations, and image processing algorithms.',
      color: 'from-indigo-400 to-indigo-600',
    },
    {
      icon: '⚙️',
      title: 'Real-Time Systems',
      description: 'Embedded systems, robotics, and IoT devices use Taylor series because they require fast computation with limited processing power.',
      color: 'from-green-400 to-green-600',
    },
    {
      icon: '📊',
      title: 'Machine Learning',
      description: 'Neural networks and optimization algorithms use Taylor series in numerical methods for computing gradients and loss functions.',
      color: 'from-amber-400 to-amber-600',
    },
  ];

  return (
    <section className="section-container bg-gradient-to-b from-slate-50 to-white">
      <h2 className="section-title">Software Engineering Applications</h2>
      <p className="section-subtitle">
        Taylor series is essential in real-world systems. Here's where you'll find it being used:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {applications.map((app, idx) => (
          <div key={idx} className="card-hover group">
            <div className={`inline-block text-4xl mb-4 p-3 bg-gradient-to-br ${app.color} bg-clip-text text-transparent`}>
              {app.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-sky-600 transition-colors">
              {app.title}
            </h3>
            <p className="text-slate-600 leading-relaxed">
              {app.description}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-sky-100 via-blue-100 to-sky-100 rounded-xl p-8 border-l-4 border-sky-500">
        <h3 className="text-2xl font-bold text-slate-900 mb-4">💼 Why Engineers Love Taylor Series</h3>
        <ul className="space-y-2 text-slate-700">
          <li className="flex items-start gap-3">
            <span className="text-xl">✓</span>
            <span><strong>Speed:</strong> Polynomial evaluation is orders of magnitude faster than computing exact functions</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-xl">✓</span>
            <span><strong>Simplicity:</strong> Universal method works across different functions and domains</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-xl">✓</span>
            <span><strong>Control:</strong> Engineers can adjust accuracy vs. performance based on requirements</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-xl">✓</span>
            <span><strong>Reliability:</strong> Well-understood, battle-tested method used for decades</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
