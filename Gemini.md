# GREENROUTE LOGISTICS — MASTER AI BUILD SPECIFICATION

## PROJECT OVERVIEW

Build a world-class enterprise operations dashboard for GreenRoute Logistics, a sustainable EV last-mile delivery company.

This is NOT a simple admin panel.

The final result must feel like a premium SaaS product used by Fortune 500 logistics companies and should combine the visual quality of Stripe, Linear, Tesla Fleet Analytics, Uber Operations Center, and modern Vercel dashboards.

The UI must immediately impress users with exceptional visual hierarchy, smooth animations, professional spacing, and enterprise-grade usability.

---

# PRIMARY OBJECTIVE

Create a real-time fleet operations command center that allows dispatchers, operations managers, and executives to monitor:

* Fleet activity
* Delivery performance
* Route optimization
* Driver efficiency
* Carbon savings
* Revenue performance
* Vehicle health
* Operational alerts

in one centralized dashboard.

---

# TECH STACK REQUIREMENTS

| Category | Technology | Version |
|----------|-----------|---------|
| **Framework** | Next.js | 15 |
| **Language** | TypeScript | 5.x |
| **Styling** | Tailwind CSS | 3.4.x |
| **Styling** | CSS Variables | - |
| **Layout** | Responsive Grid System | - |
| **Charts** | Recharts | 2.12.x |
| **Maps** | Mapbox GL | 3.x |
| **Icons** | Lucide React | 0.4.x |
| **Animations** | Framer Motion | 11.x |
| **State Management** | Zustand | 4.5.x |
| **Data Layer** | Mock real-time data generator | - |
| **Real-Time** | WebSocket simulation | - |
| **Auto-Refresh** | Every 10 seconds | - |
| **Export** | PDF Export Support | - |
| **Theme** | Dark Mode Only | - |

---

# BUSINESS PROFILE

## Company Name

**GreenRoute Logistics**

## Company Description

GreenRoute Logistics operates electric delivery fleets across 12 metropolitan regions in the United States.

### Company Scale:

| Metric | Value |
|--------|-------|
| Electric Vans | 85 |
| Drivers | 200+ |
| Daily Deliveries | 15,000+ |
| Regions | 12 |

### Mission:

Reduce urban logistics emissions by 50% before 2027 through AI-powered route optimization and a fully electric fleet.

---

# VISUAL DESIGN REQUIREMENTS

## DESIGN QUALITY

The UI must feel:

- ✅ Modern
- ✅ Premium
- ✅ Executive-level
- ✅ Data-rich
- ✅ Enterprise-grade
- ✅ High trust
- ✅ Operationally critical

### ❌ What to Avoid:

- No generic dashboard appearance
- No template-like appearance
- No beginner UI patterns
- No placeholder designs
- No flat layouts
- No amateur color usage

Everything should look **custom designed** and **production-ready**.

---

# COLOR SYSTEM

| Role | Color Name | Hex Code | Usage |
|------|-----------|----------|-------|
| **Primary** | Deep Electric Green | `#0D5C45` | Headers, primary buttons, active states |
| **Secondary** | Solar Yellow | `#FFB443` | Highlights, CTA, charts, alerts |
| **Success** | Sea Green | `#2E8B57` | Positive trends, completed deliveries |
| **Warning** | Orange Peel | `#FF8C42` | Alerts, pending items, caution |
| **Danger** | Signal Red | `#E63946` | Critical alerts, failures |
| **Info** | Digital Blue | `#4A90E2` | Information, neutral notifications |
| **Dark BG** | Almost Black-Green | `#0A0F0D` | Main application background |
| **Card BG** | Dark Gray-Green | `#1A1F1D` | Card backgrounds |
| **Sidebar BG** | Deeper Dark | `#0D1210` | Navigation sidebar |
| **Primary Text** | Off-White | `#E8EDE9` | Primary body text |
| **Secondary Text** | Gray-Green | `#8A9A8F` | Secondary labels, metadata |
| **Border** | Subtle Green | `#2A3A32` | Dividers, borders |

---

# TYPOGRAPHY

### Font Imports

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');