

## **README.md** – Weather Now 🌤️

# Weather Now 🌤️

A **responsive and modern weather application** built with **ReactJS** and **Tailwind CSS**, providing real-time weather updates in an **interactive two-section layout**.  

This project demonstrates **Level 3 submission requirements**: code sharing, deployment instructions, and detailed documentation for evaluation.

---

## 🌟 Live Demo
View the application live:  
[Weather Now on CodeSandbox](https://codesandbox.io/s/your-sandbox-link)  

*(Replace with your live deployment link, can also deploy via Vercel or Netlify)*

---

## 🎯 Project Overview
Weather Now aims to provide **fast, accurate, and visually engaging weather information**:

- **Two-Section Layout**:
  - **Left (Hero)** → Engaging visuals with icons, tagline, and gradient backgrounds
  - **Right (Weather/Search)** → Search bar, loader, error messages, and weather details  
- **Responsive Design** → Works seamlessly across mobile, tablet, and desktop
- **Real-Time Data** → Fetches weather data from Open-Meteo API using city input
- **User-Friendly Interactions** → Loader during API calls and animated icons for better UX
- **Modern Typography** → Global font: SUSE Mono

---

## ⚙️ Features

### Hero Section (Left)
- Large sun & cloud icons for visual appeal
- Tagline: *“Your Daily Sky Guide – Check forecasts instantly”*
- Gradient background dynamically changes based on weather type:
  - Sunny → Yellow to Orange
  - Cloudy → Gray tones
  - Rain → Blue to Indigo
  - Snow → Light Blue to White

### Weather Section (Right)
- **Search Bar** centered vertically for focus
- **Loader** during data fetching
- **Error Handling** for invalid city input
- **Weather Card** displaying:
  - Weather icon (sun, cloud, rain, snow)
  - 🌡️ Temperature
  - 🌬️ Wind speed
  - Wind direction (N, NE, E, etc.)

### Responsive & Interactive
- Grid layout (`grid-cols-1` on mobile, `grid-cols-2` on tablet/desktop)
- Hover effects on weather card (`scale-105`)
- Clean spacing and padding for clarity
- Text shadows for readability on gradient backgrounds

---

## 🛠️ Technology Stack
- **Frontend:** ReactJS
- **Styling:** Tailwind CSS
- **Icons:** react-icons (Weather Icons: WiDaySunny, WiCloud, WiStrongWind, WiThermometer)
- **Font:** SUSE Mono via Google Fonts
- **API:** Open-Meteo (Geocoding + Weather)
- **Deployment:** CodeSandbox / Vercel / Netlify

---

## 📁 Folder Structure
```
WeatherNow/
├─ public/
├─ src/
│  ├─ Components/
│  │  ├─ SearchBar.js       # Search input + button
│  │  ├─ WeatherCard.js     # Weather details card
│  │  ├─ Loader.js          # Loader animation
│  │  └─ Error.js           # Error messages
│  ├─ App.js                # Main application logic
│  └─ App.css               # Tailwind + global styles
├─ package.json
├─ README.md
└─ NOTES.md                 # Deep dive notes for AI usage and design decisions

````

---

## ⚡ Installation (Local Setup)
1. Clone the repository:
```bash
git clone https://github.com/yourusername/weather-now.git
````

2. Navigate into the project folder:

```bash
cd weather-now
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm start
```

5. Open your browser at:

```
http://localhost:3000
```

---

## 🤖 AI Integration (ChatGPT Guidance)

**ChatGPT was used for:**

* Designing **component structure** and **prop passing**
* Selecting **weather icons dynamically**
* Implementing **responsive grid layouts**
* Loader and error component enhancement
* Dynamic **gradient background** based on weather codes
* Styling improvements (Tailwind, hover effects, text shadows)
* Global font integration and typography consistency

**Outcome:** Faster development, cleaner code, professional UX.

---

## 🚀 Deployment

* Hosted on **CodeSandbox** for Level 2 submission
* Optional deployment on **Vercel/Netlify** for live demo
* Provides **Level 3 demonstration** of working application and code sharing

---

## 🔮 Future Enhancements

* Add **humidity, pressure, UV index**
* Include **5-day weather forecast**
* Dark/Light mode toggle
* Auto-detect user location for default weather
* Customizable themes and user preferences
* Animations for more dynamic weather visuals (optional)

---

## 🎨 Screenshots

![Weather App Screenshot](./weather-app.png)

1. Hero Section + Search Bar
2. Weather Card with temperature and wind details
3. Error message and loader demonstration

---

## 📌 Submission Level Coverage

| Level         | Requirement           | Completed                                                          |
| ------------- | --------------------- | ------------------------------------------------------------------ |
| Level 1 (50%) | AI Guidance           | ✅ ChatGPT involvement for architecture, design, and code decisions |
| Level 2 (30%) | Working App           | ✅ Hosted on CodeSandbox with live demo                             |
| Level 3 (20%) | Code Sharing + README | ✅ README + NOTES + GitHub repository shared                        |

---

## 📝 Notes

* All components are **modular and reusable**
* **Tailwind CSS** used extensively for rapid responsive design
* Loader & Error components **improve user experience**
* Two-section layout ensures **aesthetic and functional separation**


