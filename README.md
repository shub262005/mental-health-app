# 🧠 Aura — Mental Health Predictor

> A sleek, data-driven web application that predicts your mental wellness score based on your digital habits and sleep patterns.

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-FF0055?style=for-the-badge&logo=framer&logoColor=white)
![Machine Learning](https://img.shields.io/badge/ML-Linear_Regression-orange?style=for-the-badge&logo=python&logoColor=white)

---

## 📖 Overview

**Aura** is an interactive mental health predictor that leverages a pre-trained **Linear Regression** model to estimate a user's psychological well-being score (0–10) based on four key lifestyle inputs:

- 🧑 **Age**
- 📱 **Most-used Social Media Platform** (12 platforms supported)
- ⏱️ **Average Daily Screen-Time** (hours)
- 🌙 **Sleep Hours per Night**

The model was trained on the [`social_media_addiction.csv`](https://www.kaggle.com/) dataset. Model coefficients are embedded directly in the frontend (`src/predict.js`), making the app fully **serverless** — no backend required.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔮 Real-time Prediction | Instant mental wellness score calculated in-browser |
| 🎯 Wellness Classification | Good (≥7) · Moderate (≥4) · At Risk (<4) |
| 📊 Animated Score Ring | Animated circular progress indicator for the score |
| 🌐 12 Platforms Supported | Facebook, Instagram, TikTok, YouTube, WhatsApp, LinkedIn, and more |
| 💫 Smooth Animations | Powered by Framer Motion for fluid transitions |
| 🌑 Dark Mode UI | Premium glassmorphism dark theme |
| ⚡ Serverless | No backend — runs entirely in the browser |

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| **Framework** | React 19 + Vite 8 |
| **Animations** | Framer Motion 12 |
| **Icons** | Lucide React |
| **Styling** | Vanilla CSS with CSS Variables |
| **ML Model** | Linear Regression (coefficients pre-exported from Python/sklearn) |
| **Build Tool** | Vite (ESM-native) |

---

## 🚀 Getting Started

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
# Clone the repository
git clone https://github.com/shub262005/mental-health-app.git
cd mental-health-app

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📦 Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Build the production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the codebase |

---

## 🤖 How the ML Model Works

The model is a **Linear Regression** trained on social media usage data. The coefficients were exported from a Python/`scikit-learn` training pipeline and embedded in [`src/predict.js`](./src/predict.js).

### Prediction Formula

```
score = intercept
      + (Age × age_coeff)
      + (Avg_Daily_Usage_Hours × usage_coeff)
      + (Sleep_Hours_Per_Night × sleep_coeff)
      + platform_coefficient
```

The final score is **clamped between 0 and 10**.

### Platform Influence (Coefficients)

| Platform | Coefficient | Effect |
|---|---|---|
| LINE | +0.452 | Most positive |
| Twitter | +0.444 | Positive |
| LinkedIn | +0.245 | Slightly positive |
| WhatsApp | +0.259 | Slightly positive |
| Snapchat | -0.527 | Most negative |
| KakaoTalk | -0.483 | Negative |
| TikTok | -0.298 | Negative |
| Instagram | -0.267 | Negative |

---

## 📁 Project Structure

```
mental-health-app/
├── public/               # Static assets
├── src/
│   ├── App.jsx           # Main UI component (form + results)
│   ├── predict.js        # ML model weights & prediction function
│   ├── index.css         # Global styles & CSS variables
│   ├── App.css           # App-level styles
│   └── main.jsx          # React entry point
├── index.html            # HTML shell
├── vite.config.js        # Vite configuration
├── package.json          # Project metadata & dependencies
└── README.md             # This file
```

---

## 🎨 Design System

The app uses a dark glassmorphism theme with CSS custom properties:

- **Primary**: `#8B5CF6` (Purple)
- **Primary Light**: `#A78BFA`
- **Success**: `#10B981` (Green)
- **Warning**: `#F59E0B` (Amber)
- **Danger**: `#EF4444` (Red)
- **Font**: [Outfit](https://fonts.google.com/specimen/Outfit) (Google Fonts)

---

## 📊 Dataset

The model was trained on the **Social Media Addiction & Mental Health** dataset containing features like:

- `Age`, `Gender`, `Most_Used_Platform`
- `Avg_Daily_Usage_Hours`, `Sleep_Hours_Per_Night`
- `Mental_Health_Score` *(target variable)*
- `Addicted_Score` *(excluded from model inputs)*

> **Note:** `Addicted_Score` was intentionally excluded from the prediction inputs to ensure the model captures only real habit/demographic drivers.

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

<div align="center">
  Made with ❤️ and data science · <a href="https://github.com/shub262005/mental-health-app">GitHub</a>
</div>
