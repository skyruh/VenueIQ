# VenueIQ • Intelligent Event Coordination Platform

**VenueIQ** is a smart, dynamic assistant designed to streamline stadium and event management through real-time AI triage and staff coordination. Built for the **PromptWars: Virtual** challenge, it demonstrates a shift from code-intensive workflows to prompt-driven, GenAI-powered logic.

## 🚀 Live Preview
**[Insert Deployed Link Here]**

---

## 🎯 Chosen Vertical
**Event & Venue Management**
*Focused on: High-surge crowd control, real-time emergency triage, and dynamic staff redeployment.*

---

## 🧠 Approach & Logic

### AI-Driven Triage
At the heart of VenueIQ is the **AI Triage System**. When a participant reports an issue (e.g., "Water spill at block 3"), the system doesn't just log it—it uses **Google Gemini 1.5 Flash** to:
1.  **Classify** the issue (Medical, Safety, Maintenance, or Info).
2.  **Determine Urgency** (Low, Medium, Critical).
3.  **Provide Contextual Reasoning** for the classification.

### Smart Staff Redistribution
The **Command Center (Host Dashboard)** uses AI to analyze venue gate statuses. By evaluating wait times and crowd counts across all entrances, Gemini suggests the most efficient staff redeployments to minimize total attendee wait time.

---

## 🛠️ How it Works

### Tech Stack
- **Frontend**: React 19 + TypeScript + Vite.
- **Styling**: Tailwind CSS + Framer Motion (for fluid, "weightless" UI).
- **Backend/Services**: 
    - **Firebase Authentication**: Secure role-based access.
    - **Firebase Realtime Database**: For live venue status sync.
    - **Google Generative AI SDK**: Powering the intelligent coordination logic.

### Role-Based Experience
- **Host (Command)**: High-level overview with AI insights and emergency broadcast capability.
- **Staff (Field)**: Mobile-optimized task list and real-time coordination chat.
- **Participant (Attendee)**: Real-time gate status (wait times) and AI-supported incident reporting.

---

## 📝 Assumptions Made
- **Venue Topology**: Assumes a standard segmented stadium layout with multiple entrance "nodes".
- **Dynamic Data**: In this demo, venue node data is simulated to demonstrate real-time AI reactive behavior.
- **Internet Connectivity**: Assumes stable field connectivity for real-time Firebase sync.

---

## 🧪 Testing State
Validated via **Vitest** unit tests for core AI classification and triage logic. Run `npm test` to verify functional correctness.

---

## ♿ Accessibility
Built with standard ARIA landmarks, semantic HTML5 structure, and inclusive UI patterns to ensure usability for all event staff and attendees.
