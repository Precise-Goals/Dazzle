# ⚡ Dazzle

**AI Command Center for Industrial EV Supply Chain & Asset Intelligence**

Dazzle is engineered by **Team Falcons** to accelerate the industrial transition to electric vehicles. By unifying EV Asset Performance Management (APM) and supply chain traceability, Dazzle provides fleet operators and manufacturers with the operational intelligence needed to scale sustainably.

---

## 🛠️ Tech Stack
- **Frontend Framework:** Next.js (App Router)
- **Package Manager & Runtime:** Bun
- **Styling:** Tailwind CSS
- **Backend & Database:** Firebase (Firestore, Auth)
- **AI Engine:** Sarvam AI

---

## 🎨 UI Theme (The "Pikachu" Formal Scheme)
High-fidelity, minimalistic, industrial interface designed for clarity.
- **Deep Slate:** `#0F172A` (Text, Panels, Navigation)
- **Electric Yellow:** `#FACC15` (Primary Actions, Accents, Branding)
- **Crisp White:** `#F9FAFB` (Main Backgrounds, Cards)
- **Alert Red:** `#EF4444` (Warnings, Critical Statuses)

---

## 🔐 Environment Variables

Create a `.env.local` file in the root directory and configure the following keys:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY="your_api_key_here"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your_project_id.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="your_project_id"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your_project_id.appspot.com"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="your_sender_id"
NEXT_PUBLIC_FIREBASE_APP_ID="your_app_id"

# Sarvam AI
SARVAM_API_KEY="your_sarvam_api_key_here"
```

---

## 🚀 Running Locally

1. **Install dependencies:**
   ```bash
   bun install
   ```

2. **Run the development server:**
   ```bash
   bun run dev
   ```
   
   Access the command center at `http://localhost:3000`.
