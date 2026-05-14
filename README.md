# PIN Vulnerability Analyzer

A sleek, real-time web application designed to evaluate the security of PINs and passcodes. This tool analyzes passcode entropy, estimates brute-force crack times under various threat models, and provides actionable recommendations to improve security.

## Features

- **🔒 Real-Time Entropy Calculation**: Instantly computes the total possible combinations based on the length and character types (numeric, alphabetic, special characters) used in the passcode.
- **⏱️ Brute-Force Estimation**: 
  - **Unrestricted Attacks**: Calculates "Fastest Crack Time" for scenarios where security is bypassed (e.g., offline hash cracking).
  - **Restricted Attacks**: Estimates crack time accounting for smart device features like hardware lockouts.
- **⚙️ Configurable Threat Models**: Fine-tune the attacker's speed (from 10k to 1 Billion tries per second) and adjust device lockout metrics (tries before lockout, lockout duration) to simulate specific scenarios.
- **⚠️ Heuristics & Vulnerability Detection**: Automatically flags unsafe patterns, such as sequential numbers (e.g., "1234"), repeated characters (e.g., "0000"), and commonly used PINs (e.g., "2580").
- **🎨 Premium Cyber Aesthetics**: A dark, glowing, glassmorphism-inspired UI built with responsive layout and fluid animations.

## Tech Stack

- **Framework**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

## Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18 or higher) installed.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/pin-vulnerability-analyzer.git
   ```
2. Navigate to the project directory:
   ```bash
   cd pin-vulnerability-analyzer
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:

```bash
npm run dev
```

This will run the application locally, typically accessible at `http://localhost:3000`.

### Building for Production

Compile the application for production deployment:

```bash
npm run build
```

The optimized build will be output to the `dist/` directory.

## Project Structure

- `src/App.tsx`: The main React component containing the UI, state management, and animations.
- `src/utils/security.ts`: Core cryptographic math, heuristic detection algorithms, and entropy analysis logic.
- `src/index.css`: Global Tailwind configuration and custom CSS variables.

## License

This project is licensed under the MIT License.
