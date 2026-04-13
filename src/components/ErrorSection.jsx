import { generateGraphData, exactFunction, taylorApproximation } from '../utils/taylor';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function ErrorSection() {
  // Generate error data for visualization
  const generateErrorData = () => {
    const data = [];
    for (let x = -3; x <= 3; x += 0.1) {
      const exact = exactFunction('sin', x);
      const approx1 = taylorApproximation('sin', x, 0, 1);
      const approx3 = taylorApproximation('sin', x, 0, 3);
      const approx5 = taylorApproximation('sin', x, 0, 5);

      data.push({
        x: parseFloat(x.toFixed(1)),
        error1: Math.abs(exact - approx1),
        error3: Math.abs(exact - approx3),
        error5: Math.abs(exact - approx5),
      });
    }
    return data;
  };

  const errorData = generateErrorData();

  return (
    <section className="section-container bg-gradient-to-b from-white to-slate-50">
      <h2 className="section-title">Error & Accuracy</h2>
      <p className="section-subtitle">
        Understanding how error changes with distance from the expansion point and number of terms.
      </p>

      {/* Key concepts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="card border-l-4 border-orange-500">
          <div className="text-4xl mb-3">📍</div>
          <h3 className="font-bold text-slate-900 mb-2">Expansion Point Matters</h3>
          <p className="text-sm text-slate-600">
            Accuracy is best near the expansion point (a). The farther you go from a, the larger the error becomes.
          </p>
        </div>

        <div className="card border-l-4 border-emerald-500">
          <div className="text-4xl mb-3">📈</div>
          <h3 className="font-bold text-slate-900 mb-2">More Terms = Less Error</h3>
          <p className="text-sm text-slate-600">
            Each additional term in the Taylor polynomial reduces the error over a wider range of x values.
          </p>
        </div>

        <div className="card border-l-4 border-sky-500">
          <div className="text-4xl mb-3">⚖️</div>
          <h3 className="font-bold text-slate-900 mb-2">Trade-offs</h3>
          <p className="text-sm text-slate-600">
            More terms cost more computation. Engineers choose terms based on required accuracy.
          </p>
        </div>
      </div>

      {/* Error visualization */}
      <div className="card mb-12">
        <h3 className="font-bold text-lg text-slate-900 mb-4">Error vs Distance from Expansion Point</h3>
        <p className="text-sm text-slate-600 mb-6">
          This graph shows the approximation error for sin(x) using different numbers of terms. Notice how error grows as you move away from x=0.
        </p>

        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={errorData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="x"
              stroke="#64748b"
              label={{ value: 'x', position: 'insideBottomRight', offset: -10 }}
            />
            <YAxis
              stroke="#64748b"
              label={{ value: 'Absolute Error', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #cbd5e1',
                borderRadius: '8px',
              }}
              formatter={(value) => value.toFixed(6)}
              labelStyle={{ color: '#1e293b' }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="error1"
              stroke="#f97316"
              strokeWidth={2}
              dot={false}
              name="1 term"
              isAnimationActive={true}
            />
            <Line
              type="monotone"
              dataKey="error3"
              stroke="#fbbf24"
              strokeWidth={2}
              dot={false}
              name="3 terms"
              isAnimationActive={true}
            />
            <Line
              type="monotone"
              dataKey="error5"
              stroke="#10b981"
              strokeWidth={2}
              dot={false}
              name="5 terms"
              isAnimationActive={true}
            />
          </LineChart>
        </ResponsiveContainer>

        <p className="text-xs text-slate-500 mt-4 text-center">
          Orange: 1 term (high error) | Yellow: 3 terms (medium error) | Green: 5 terms (low error)
        </p>
      </div>

      {/* Best practices */}
      <div className="bg-gradient-to-r from-blue-50 to-sky-50 rounded-xl p-8 border-2 border-sky-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6">✅ Best Practices</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="font-semibold text-slate-900 mb-2">Choose the right expansion point</p>
            <p className="text-slate-700">
              Select a value where you need the best accuracy. This is typically near the most common input values.
            </p>
          </div>
          <div>
            <p className="font-semibold text-slate-900 mb-2">Balance terms and performance</p>
            <p className="text-slate-700">
              Use the minimum number of terms needed for your application's tolerance level.
            </p>
          </div>
          <div>
            <p className="font-semibold text-slate-900 mb-2">Validate your approximation</p>
            <p className="text-slate-700">
              Always test to ensure error is within acceptable limits for your specific use case.
            </p>
          </div>
          <div>
            <p className="font-semibold text-slate-900 mb-2">Document your choices</p>
            <p className="text-slate-700">
              Keep notes on why you chose a specific expansion point and number of terms.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
