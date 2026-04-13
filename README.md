# VenueIQ • Intelligent Event Coordination Platform

**VenueIQ** is a smart, dynamic assistant designed to streamline stadium and event management through real-time AI triage and staff coordination. Built for the **PromptWars: Virtual** challenge, it demonstrates a shift from code-intensive workflows to prompt-driven, GenAI-powered logic.

## 🚀 Live Preview
**[Insert Deployed Link Here]**

---

## 🚀 Key Features

### 1. Hybrid Venue Coordination System
A dynamic viewport engine that allows the **Command Center (Host)** to toggle between:
- **Spatial Layout Mode**: An interactive map overlaying live entry/exit gate metrics, crowd size, and wait times.
- **Live Feed Mode**: High-fidelity video monitoring (simulated) of specific venue sectors.

### 2. AI-Driven "Restricted View"
Leveraging **Google Gemini 1.5 Flash**, VenueIQ provides privacy-first transparency:
- If video access is restricted by security, attendees receive **summarized critical insights** (e.g., congestion alerts, recommended entry points) synthesized directly from venue telemetry.
- Full access mode allows participants to view live feeds with integrated peak-flow analytics.

### 3. Intelligent Triage & Staffing
- **Auto-Triage**: Real-time classification of attendee reports (Medical, Safety, Maintenance) using Gemini.
- **Staff Suggester**: AI-driven redistribution logic to minimize bottlenecking at entrances.

### 4. Real-Time Sync
Powered by **Firebase**, ensuring all dashboards (Host, Staff, Participant) stay perfectly synchronized with the global system configuration.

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

### Tech Stack / Google Services
- **Google Gemini 1.5 Flash**: Orchestrates triage, action suggestions, and venue insight generation.
- **Firebase (Auth, RTDB, Firestore)**: Backend infrastructure for authentication and synchronized state.
- **Vite + React + Tailwind**: Modern, accessible, and high-performance UI.
- **Vitest**: Robust test suite for core AI and venue logic.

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

---
*Created for the PromptWars: Virtual Hackathon - 2026*
