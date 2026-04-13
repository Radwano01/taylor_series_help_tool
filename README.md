# Taylor Series Visualizer

A modern, interactive educational website built with React + Vite + Tailwind CSS to help students visually understand Taylor Series approximations.

## Features

- **Interactive Visualization**: Watch how Taylor polynomials approximate functions in real-time
- **Multiple Functions**: Explore e^x, sin(x), and cos(x)
- **Live Updates**: Adjust terms, x values, and expansion points with instant graph updates
- **Value Comparison**: See exact values, approximations, and error calculations
- **Polynomial Display**: View the current Taylor polynomial in readable mathematical notation
- **Educational Content**: Learn why Taylor series matter in mathematics and software engineering
- **Responsive Design**: Works beautifully on desktop and mobile devices

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The development server will open at `http://localhost:5173`

## Project Structure

```
taylor-series-visualizer/
├── src/
│   ├── components/
│   │   ├── HeroSection.jsx           # Hero banner
│   │   ├── Controls.jsx              # Interactive controls
│   │   ├── GraphPanel.jsx            # Recharts graph visualization
│   │   ├── ValueCards.jsx            # Exact value, approximation, error
│   │   ├── PolynomialDisplay.jsx     # Shows Taylor polynomial terms
│   │   ├── ExplanationSection.jsx    # Educational cards
│   │   └── RealWorldRelevance.jsx    # Applications of Taylor series
│   ├── utils/
│   │   └── taylor.js                 # Math logic for Taylor approximation
│   ├── App.jsx                       # Main app component
│   ├── main.jsx                      # React DOM render
│   └── index.css                     # Tailwind + component styles
├── index.html                        # HTML entry point
├── package.json                      # Dependencies
├── vite.config.js                    # Vite configuration
├── tailwind.config.js                # Tailwind configuration
└── postcss.config.js                 # PostCSS configuration
```

## Math Implementation

### Taylor Series Formulas

**e^x**: ∑(x^n / n!) from n=0 to ∞

**sin(x)**: ∑((-1)^n × x^(2n+1) / (2n+1)!) from n=0 to ∞

**cos(x)**: ∑((-1)^n × x^(2n) / (2n)!) from n=0 to ∞

### Key Functions (taylor.js)

- `getExactValue(func, x)` - Calculate exact function value
- `getTaylorApproximation(func, x, n, a)` - Calculate n-term Taylor approximation
- `getTaylorTerms(func, n, a)` - Get display-friendly polynomial terms
- `getAbsoluteError(exact, approx)` - Calculate approximation error
- `generateGraphData(func, n, a, range)` - Generate data for visualization

## Technologies Used

- **React 18** - UI framework
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first styling
- **Recharts** - React chart library
- **JavaScript** - Pure math calculations

## Design

- **Color Scheme**: Dark academic theme (slate/blue)
- **Typography**: Clean, professional hierarchy
- **Responsiveness**: Mobile-first, adapts to all screen sizes
- **Accessibility**: Semantic HTML, proper contrast ratios

## Learning Outcomes

Users of this visualizer will understand:
- How Taylor series approximate complex functions with polynomials
- Why more terms provide better approximations
- How the approximation improves near the expansion point
- Why Taylor series are fundamental to computational mathematics
- Real-world applications in software, graphics, and engineering

## License

Open source educational tool.
