# 📊 KoinX Tax Loss Harvesting Dashboard

[![React](https://img.shields.io/badge/React-18.2.0-blue.svg?logo=react&logoColor=white)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.2.0-646CFF.svg?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.3-38B2AC.svg?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2.2-3178C6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

A stunning, real-time **Tax Loss Harvesting & Optimisation Dashboard** designed for cryptocurrency portfolios. Built on top of **React**, **TypeScript**, and **TailwindCSS**, this utility enables users to strategically select and offset capital gains (STCG & LTCG) with simulated asset sales, calculating potential tax savings in real-time.

---

## 🌟 Key Features

- 💸 **Real-Time Tax Loss Harvesting Math**: Instant recalculation of Short-Term Capital Gains (STCG), Long-Term Capital Gains (LTCG), and total tax savings upon selecting holdings.
- ⚡ **Interactive Dashboard**: High-fidelity dark mode user interface featuring smooth transitions, count-up value animations, and dynamic state styling.
- 📊 **Comprehensive Holdings Breakdown**: Advanced interactive table showcasing:
  - Total holdings amount and average buy price.
  - Current real-time market prices.
  - Breakdown of STCG & LTCG for each individual asset.
  - Interactive queue indicating the target amount to sell.
- 🔀 **Advanced Sorting**: Multi-column sorting (Asset Name, Current Price, STCG, LTCG) in both ascending and descending directions.
- 🤝 **Clear Disclaimers & Notes**: Accordion drawer detailing important tax terms (STCG vs. LTCG definition, informational limits) keeping the user compliant and informed.
- 📱 **Fully Responsive Layout**: Built with custom media queries and modern CSS for flawless desktop and mobile performance.

---

## 🛠️ Technology Stack

- **Framework**: [React 18](https://reactjs.org/) (Functional Components, `useCallback`, `useMemo`, Custom refs)
- **Build Tool**: [Vite](https://vitejs.dev/) (Ultra-fast Hot Module Replacement)
- **Styling**: [TailwindCSS 3](https://tailwindcss.com/) + Custom CSS variables (vibrant gradients, bespoke scrollbars, and customized custom-checkbox elements)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strictly typed interfaces for api requests, calculated states, and props)
- **API Simulation**: Latency-simulated asynchronous mock endpoints for Capital Gains & Holdings data.

---

## 📂 Project Structure

```bash
koinx-tax-harvesting/
├── public/                 # Static assets
├── src/
│   ├── api/                # Mock APIs (Holdings & Capital Gains data)
│   │   ├── capitalGainsApi.ts
│   │   └── holdingsApi.ts
│   ├── components/         # Reusable presentation & logic components
│   │   ├── CapitalGainsCard.tsx  # Dynamic STCG/LTCG comparison cards with count animation
│   │   ├── HoldingsTable.tsx     # Interactive multi-column table with queues & checkboxes
│   │   └── DisclaimerSection.tsx # Accordion drawer for tax guidance disclaimers
│   ├── types/              # Type safety interfaces (GainData, Holding, CapitalGains)
│   │   └── index.ts
│   ├── App.tsx             # Main application orchestrator and state coordinator
│   ├── index.css           # Global custom utilities, animations, and Tailwind base
│   └── main.tsx            # Application entry point
├── package.json            # Scripts and dependency lists
├── tailwind.config.js      # Custom theme settings and extensions
├── tsconfig.json           # TypeScript configuration details
└── vite.config.ts          # Vite-specific settings
```

---

## 📈 The Harvesting Math Behind the App

Tax loss harvesting is the strategy of selling assets at a loss to offset capital gains tax liabilities. The application implements this dynamically using the following logic:

### 1. Pre-Harvesting Baseline
$${\text{Realised Capital Gains}}_{\text{pre}} = (\text{STCG Profit} - \text{STCG Loss}) + (\text{LTCG Profit} - \text{LTCG Loss})$$

### 2. Post-Harvesting Simulation
When you check/select an asset from your holdings table, the application simulates the immediate realization of its unrealised gains or losses:
- If a selected asset has a **negative** STCG/LTCG, it increases the harvested losses, reducing your net capital gains.
- If a selected asset has a **positive** STCG/LTCG, it offsets your losses.

$${\text{Realised Capital Gains}}_{\text{post}} = (\text{STCG Profit} + \sum \text{sp} - (\text{STCG Loss} + \sum \text{sl})) + (\text{LTCG Profit} + \sum \text{lp} - (\text{LTCG Loss} + \sum \text{ll}))$$

### 3. Estimated Tax Savings
$${\text{Tax Savings}} = {\text{Realised Capital Gains}}_{\text{pre}} - {\text{Realised Capital Gains}}_{\text{post}}$$
*(Only triggered when harvesting successfully reduces the net taxable capital gains liability).*

---

## 🚀 Getting Started

### 📋 Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v16+ recommended) and `npm` installed.

### ⚙️ Installation

1. Clone the repository or navigate to the project folder:
   ```bash
   cd koinx-tax-harvesting
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

### 💻 Running Locally

Start the Vite development server:
```bash
npm run dev
```
Open your browser and navigate to the address shown in your terminal (typically `http://localhost:5173`).

### 📦 Build & Deployment

To create a production-optimized build of the project:
```bash
npm run build
```
This builds static assets into the `dist/` directory.

### 🚀 Deploying to Vercel

This repository has been configured with a `vercel.json` file for optimal routing and performance. You can deploy it using two methods:

#### Method 1: Git Integration (Recommended)
1. Push your code to your GitHub repository.
2. Sign in to [Vercel](https://vercel.com).
3. Click **Add New** > **Project**.
4. Import your `koinx-tax-harvesting` GitHub repository.
5. Vercel automatically detects **Vite** as the framework. Keep default build and output settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build` (or `vite build`)
   - **Output Directory**: `dist`
6. Click **Deploy**. Vercel will automatically redeploy your changes every time you push to GitHub!

#### Method 2: Vercel CLI (Local Deployment)
You can deploy directly from your local terminal using the Vercel CLI:
1. Run the initial deployment configuration:
   ```bash
   npx vercel
   ```
2. Follow the on-screen prompts to log in (if needed), select your Vercel scope, and link your project.
3. Deploy to production:
   ```bash
   npx vercel --prod
   ```

---

## ⚖️ Disclaimer

*The calculations provided by this application are estimates for educational and planning purposes only. Cryptographic asset taxation is subject to rapid change and differs dramatically depending on your tax jurisdiction. Always consult a certified financial planner (CFP) or tax professional before making real-world trading decisions.*

---
<p align="center">Made with 💙 for the KoinX Developer Community</p>
