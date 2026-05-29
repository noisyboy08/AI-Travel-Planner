# 🌍 AI Travel Planner — Travel Next Level

A premium, state-of-the-art hybrid web application featuring **cutting-edge dark-glassmorphism visuals**, dynamic layout animations, and an intelligent rule-based FastAPI itinerary planning API. Rebuilt for high-performance end-to-end responsiveness and styled to deliver a stunning visual wow-factor on any viewport.

---

## ✨ Features & Design Aesthetics

### 🎨 Dark-Glassmorphism UI System
- **Rich Aesthetics**: Crafted using harmonized HSL color palettes, neon radial glows (`radial-gradient`), and high-blur glass filters (`backdrop-filter: blur(24px)`) that feel extremely premium and state of the art.
- **Dynamic Micro-Animations**: Interactive hover effects and transitions built with **GSAP (GreenSock Animation Platform)**, **ScrollTrigger**, and split-line typography for standard-setting layout fluidity.
- **Custom Cursor & Elements**: Rich custom styling for system cursors, form selectors, and input components featuring linear brand gradient actions (`#32a8dd` to `#2196F3`).

### ✈️ End-to-End Scoped Search Widget (`.calc_box`)
- **Dual Tab Searching**: Toggle between Flight and Hotel searches with instant state updates.
- **Google Flights & Booking.com Redirections**: Generates scoped Google Flights searches with adult pax calculations and Booking.com search queries that open dynamically in new tabs.
- **Zero ID Conflicts**: Employs scoped generic selectors (`e.target` and classes) to allow multiple widgets (inline body hero card and floating pill pop-ups) to operate concurrently on the same page with zero script clashes.
- **Smart Date Management**: Scopes date defaults independently for each widget, pre-populating departures/check-ins exactly 14 days out and returns/check-outs exactly 21 days out.

### 🐍 Hybrid FastAPI Backend Architecture
- **Stateless API Endpoints**: Rule-based itinerary generator endpoint `/api/plan` built with Pydantic payload parsing.
- **Smart Asset Routing**: Custom FastAPI mapping of widget sub-directories (routing requests for `/trpwdg.com/content` directly to local `content.html` files), removing local asset console 404 errors.

---

## 📁 Repository Directory Structure

```
AI Travel Planner/
├── backend.py                        # FastAPI / ASGI Python backend server
├── vercel.json                       # Vercel hybrid Serverless/Static deployment rules
├── requirements.txt                  # Python production dependencies
├── index.html                        # Main Home page template
├── partnership.html                  # Brand partners & collaborations
├── hotels.html                       # Premium accommodations search
├── destinations.html                 # Dream travel destinations showcase
├── contact.html                      # Customer support & inquiry form
├── blog.html                         # Editorial travel logs & stories
│
├── travelnextlvl.de/                 # Deutsch language localized content
│   └── en.html                       # English mirrors
│
├── trpwdg.com/                       # Offline-ready Travelpayouts widgets assets
│   ├── wl_web/                       # JS bundle configurations
│   ├── content.html                  # 3.7MB Compiled travel calculator DOM structure
│   └── powered_by/                   # branding image assets
│
└── cdn.prod.website-files.com/       # Global assets (brand CSS stylesheets & icons)
```

---

## 🚀 Installation & Quick Start

### 1. Simple Local Hosting (Frontend Only)
You can directly open `index.html` in your web browser for a quick visual walkthrough.

### 2. Local Python Server (Recommended)
Launch the hybrid stack locally to run the custom itinerary API and serve local search widgets:

```bash
# Clone the repository
git clone https://github.com/your-username/ai-travel-planner.git
cd "AI Travel Planner"

# Install production dependencies
python -m pip install -r requirements.txt

# Start the FastAPI / Uvicorn backend server
python backend.py
```

Open your browser and navigate to **`http://127.0.0.1:8000/index.html`**.

---

## ⚡ Vercel Deployment (Production-Ready)

This repository is **fully pre-configured for Vercel deployment** with a single click or `git push`. The hybrid Python/Static configuration handles the Python API serverless functions and serves all static assets (HTML, CSS, Webflow bundles) dynamically.

### Deploy Steps:
1. Push this repository to **GitHub**.
2. Go to **Vercel**, import your GitHub repository.
3. Vercel will automatically parse the `vercel.json` configuration and deploy the project immediately!

---

## 🧪 Testing Suite

Production-level automated test suite utilizing **Playwright** and **pytest** to check navigation flows, asset rendering, and visual regression.

### Run Tests:
```bash
# Install test packages
python -m pip install pytest pytest-playwright
playwright install

# Run the test suite
python -m pytest
```

### Coverage:
- ✅ Section rendering and animations
- ✅ Navigation routes across templates
- ✅ 404 assets detection
- ✅ Screenshot capture for layout inspection
