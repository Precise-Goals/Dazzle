<div align="center">
  
  
  <h1>Dazzle</h1>
  <h3>AI Command Center for Industrial EV Supply Chain & Asset Intelligence</h3>
  <img src="https://img.shields.io/badge/Build-Passing-brightgreen?style=for-the-badge" alt="Build Status">
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="License">
  <img src="https://img.shields.io/badge/Version-1.0.0-orange?style=for-the-badge" alt="Version">
</div>

---

## 👥 The Team: Falcons

Built with precision and vision by **Team Falcons**.
* **Sarthak Patil**
* **Prathamesh Kolhe**
* **Gaurav Chaudhari**
* **Jay Magar**

---

## 🚀 Executive Summary

**Dazzle** is an enterprise-grade AI command center engineered to accelerate the industrial transition to electric vehicles (EVs). By unifying EV Asset Performance Management (APM) and supply chain traceability, Dazzle provides fleet operators and manufacturers with the operational intelligence needed to scale sustainably. 

We bridge the gap between net-zero mandates and ground-level execution, ensuring that industrial EV fleets operate at peak efficiency while mitigating complex multi-tier supply chain risks.

---

## 📜 Product Requirement Document (PRD)

### 🚨 Problem Statement
Despite over 2 million EVs registered in India in FY2025, commercial and industrial penetration remains critically low at **< 2.5%**. While Total Cost of Ownership (TCO) parity with diesel has been achieved—bolstered by FAME-II incentives—the true bottleneck is **operational intelligence**. 
- **Fleet Operators** lack robust tools to manage EV procurement, battery lifecycles, and charging infrastructures with rigorous asset intelligence.
- **EV Manufacturers** face opaque, multi-tier supply chain risks, particularly concerning lithium/cobalt sourcing and cell-to-pack traceability.

### 💡 The Market Opportunity
Dazzle directly solves these dual challenges by providing a centralized intelligence hub. We empower the industrial EV transition and secure the manufacturing supply chain, significantly accelerating the global Net Zero mandate.

### 🎯 Target Audience
- **Industrial Fleet Operators:** Seeking to electrify their fleets and optimize asset lifecycles.
- **EV Manufacturers (OEMs):** Requiring deep supply chain traceability and quality assurance on the shop floor.
- **Sustainability Officers:** Tracking Scope 1 emission reductions against Net Zero targets.

---

## 🧠 Core AI Modules (The Solution)

Dazzle is powered by state-of-the-art AI agents designed to handle specialized operational domains:

1. **🔋 EV Asset Performance Management (APM) Agent**
   - **Capabilities:** Predictive AI monitoring of battery State of Health (SoH), thermal events, and charge cycles.
   - **Impact:** Forecasts degradation curves and triggers proactive maintenance, maximizing asset uptime.

2. **🎙️ Voice-Enabled Shop Floor QA**
   - **Powered by:** Sarvam AI (Saaras v3 for Speech-to-Text).
   - **Capabilities:** Voice-logging for quality inspectors using code-mixed languages.
   - **Impact:** Seamlessly tracks cell voltage anomalies and traces manufacturing defects without manual data entry.

3. **🔗 Supply Chain Traceability Multi-Agent**
   - **Capabilities:** Maps and analyzes supplier concentration risks alongside incoming battery cell inspection data.
   - **Impact:** Ensures resilient and transparent sourcing of critical raw materials.

4. **🌍 Carbon Intelligence Tracker**
   - **Capabilities:** A geospatial dashboard tracking Scope 1 emission reductions on a route-by-route basis.
   - **Impact:** Provides auditable metrics against corporate Net Zero targets.

5. **⚡ Fleet Electrification Readiness**
   - **Capabilities:** Analyzes existing diesel fleet routing and duty cycles.
   - **Impact:** Recommends optimal EV replacements tailored to specific operational requirements.

---

## 🏗️ System Architecture & Tech Stack

Dazzle is built on a modern, ultra-fast, and scalable architecture.

### ⚙️ Tech Stack
- **Frontend Framework:** Next.js (App Router), standard JavaScript (No TypeScript).
- **Package Manager & Runtime:** Bun (chosen for ultra-fast performance).
- **Backend & Database:** Firebase (Firestore for real-time telemetry, Firebase Auth for secure access).
- **AI Engine:** Sarvam AI 
  - *Sarvam-105B* for APM chat and reasoning.
  - *Saaras v3* for code-mixed Speech-to-Text.
- **Styling:** Tailwind CSS.

### 🎨 UI/UX Theme: The "Pikachu" Formal Scheme
A high-fidelity, minimalistic, and industrial interface designed for clarity and impact.
- **Backgrounds:** Crisp White (`#FFFFFF`, `#F9FAFB`)
- **Primary Actions:** Electric Yellow (`#FACC15`)
- **Text & Panels:** Deep Slate/Black (`#0F172A`)
- **Alerts:** Alert Red (`#EF4444`)

---

## 🛠️ Getting Started

### Prerequisites
- Install [Bun](https://bun.sh/)
- Set up a [Firebase Project](https://firebase.google.com/)
- Obtain a [Sarvam AI API Key](https://sarvam.ai/)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-org/dazzle.git
   cd dazzle
   ```

2. **Install dependencies using Bun:**
   ```bash
   bun install
   ```

3. **Configure Environment Variables:**
   Copy the example environment file and fill in your credentials.
   ```bash
   cp .env.example .env.local
   ```

4. **Run the development server:**
   ```bash
   bun run dev
   ```
   *Navigate to `http://localhost:3000` to access the command center.*

---

## 🔐 Environment Variables (`.env.example`)

Create a `.env.local` file in the root directory with the following structure:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY="your_firebase_api_key"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your_project.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="your_project_id"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your_project.appspot.com"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="your_sender_id"
NEXT_PUBLIC_FIREBASE_APP_ID="your_app_id"

# Sarvam AI Configuration
SARVAM_API_KEY="your_sarvam_api_key"
```

---

## 🔮 Future Roadmap

Dazzle is continuously evolving. Our immediate scalability plans include:
- **🔌 V2G (Vehicle-to-Grid) Integration:** Advanced modules for optimized, bidirectional fleet charging.
- **🏙️ 3D Digital Twins:** Interactive digital replicas of physical fleet hubs for advanced capacity planning and simulation.

---

<div align="center">
  <i>Accelerating the Net Zero Mandate with Asset Intelligence.</i><br>
  <b>Built by Team Falcons</b>
</div>
