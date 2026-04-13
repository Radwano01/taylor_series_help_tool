export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-100">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12">
          {/* Project Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">Taylor Series Visualizer</h3>
            <p className="text-slate-400 leading-relaxed mb-4">
              An interactive educational tool to understand how Taylor series approximations work in real-world software engineering applications.
            </p>
            <p className="text-sm text-slate-500">
              Built with React, Vite, Recharts, and Tailwind CSS
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="#visualizer" className="hover:text-sky-400 transition-colors">
                  → Interactive Visualizer
                </a>
              </li>
              <li>
                <a href="#what-is" className="hover:text-sky-400 transition-colors">
                  → Learn Concepts
                </a>
              </li>
              <li>
                <a href="#applications" className="hover:text-sky-400 transition-colors">
                  → Real-World Apps
                </a>
              </li>
              <li>
                <a href="#error" className="hover:text-sky-400 transition-colors">
                  → Error Analysis
                </a>
              </li>
            </ul>
          </div>

          {/* Contact/Notes */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Project Details</h3>
            <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
              <p className="text-sm text-slate-300">
                <strong>Course:</strong> Educational Software Engineering
              </p>
              <p className="text-sm text-slate-300 mt-2">
                <strong>Topic:</strong> Mathematical Approximation in Software
              </p>
              <p className="text-sm text-slate-300 mt-2">
                <strong>Year:</strong> 2025-2026
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 py-8">
          <div className="text-center">
            <p className="text-slate-400 mb-2">
              © 2026 Taylor Series Visualizer - Educational Tool - Designed by [Rıdvan Rahmun Elbekri | 251504855]
            </p>
            <p className="text-xs text-slate-500">
              Built for students and engineers learning mathematical foundations of software
            </p>
          </div>
        </div>

        {/* Credits */}
        <div className="bg-slate-800 rounded-lg p-4 mb-0 border border-slate-700">
          <p className="text-xs text-slate-400 text-center leading-relaxed">
            This project demonstrates interactive learning through visualization. It uses Taylor series to show how complex functions can be efficiently approximated using simple polynomials - a fundamental concept in numerical computing, game physics, scientific simulations, and real-time systems.
          </p>
        </div>
      </div>
    </footer>
  );
}
