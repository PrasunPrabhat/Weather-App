# `README.md` – Weather Now 🌤️

---

## **Section 1: Project Overview**

### **Project Title**

**Weather Now 🌤️**

### **Description**

Weather Now is a responsive, user-friendly web application for outdoor enthusiasts. Users can quickly search any city to view **current weather conditions**, including temperature, wind speed & direction, and weather icons. The app emphasizes **clean UI, interactivity, and modular design**.

---

### **User Story**

- **Persona:** Jamie, outdoor enthusiast
- **Need:** Quickly check current weather before heading outside.
- **Goal:** Minimal, fast-loading interface showing relevant weather info.

---

### **Tech Stack**

- **Framework:** React + Vite (JavaScript)
- **Styling:** Tailwind CSS
- **Icons:** React Icons (`react-icons/wi`) for weather & wind visuals
- **API:** Open-Meteo (current weather + geocoding)
- **State Management:** React `useState`
- **Hosting:** Free live hosting (CodeSandbox / StackBlitz / Vercel)

---

### **Live Demo**

<a href="https://weather-app-one-phi-64.vercel.app/" target="_blank">
  <img src="https://img.shields.io/badge/Live%20Now-Click%20Here-brightgreen" alt="Live Now">
</a>

---

### **Features**

1. **City Search**

   - Enter city name → fetch current weather

2. **Weather Display**

   - Temperature (°C)
   - Weather icon based on Open-Meteo `weathercode`
   - Wind speed + compass direction

3. **Error Handling**

   - City not found / Network errors

4. **Loading Spinner**

   - Animated loader during API calls

5. **Responsive UI**

   - Works on desktop & mobile

6. **Modular Components**

   - `SearchBar`, `WeatherCard`, `Error`, `Loader`

---

### **Screenshots**

![Weather App Screenshot](./weather-app.png)

---

## **Section 2: Code Deep Dive**

### **1. Project Structure**

```
weather-app/
 ├─ public/
 │   └─ favicon.ico
 ├─ src/
 │   ├─ components/
 │   │   ├─ SearchBar.jsx      # City input + search button
 │   │   ├─ WeatherCard.jsx    # Weather display with icons
 │   │   ├─ Error.jsx          # Error messages
 │   │   └─ Loader.jsx         # Loading spinner
 │   ├─ App.jsx                # Main app logic + state management
 │   ├─ index.css              # Tailwind CSS
 │   └─ main.jsx               # ReactDOM render
 ├─ .gitignore
 ├─ index.html
 ├─ package.json
 ├─ tailwind.config.js
 └─ postcss.config.js
```

---

### **2. Component Overview**

#### **SearchBar.jsx**

- Input box + search button
- Props:

  - `city` → current input value
  - `setCity` → setter for React state
  - `handleSearch` → triggers API call

---

#### **WeatherCard.jsx**

- Displays weather info in a card:

  - Temperature
  - Weather icon via `getWeatherIcon(weathercode)`
  - Wind speed + `getWindDirection(winddirection)`

- Props:

  - `weatherData` → full weather object with city name & country

**Example of `current_weather` object:**

```json
{
  "temperature": 32.4,
  "windspeed": 15.2,
  "winddirection": 270,
  "weathercode": 2,
  "time": "2025-09-20T08:00"
}
```

---

#### **Error.jsx**

- Displays errors (city not found, network failure)
- Props: `message` → string

---

#### **Loader.jsx**

- Animated spinner shown while fetching data

---

### **3. App.jsx Logic**

**State Management:**

- `city` → input value
- `weatherData` → fetched weather data
- `loading` → boolean to show spinner
- `error` → string for error messages

**API Calls:**

1. **Geocoding API**

```text
https://geocoding-api.open-meteo.com/v1/search?name={city}
```

2. **Weather API**

```text
https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current_weather=true
```

**Flow:**

1. User types city → clicks search
2. `handleSearch()` fetches coordinates
3. Fetches current weather
4. Displays `WeatherCard` or `Error`

---

### **4. Utility Functions**

```js
function getWeatherIcon(code) {
  // Map Open-Meteo weathercode to React Icons
}

function getWindDirection(deg) {
  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const index = Math.round(deg / 45) % 8;
  return directions[index];
}
```

---

### **5. Styling**

- Tailwind CSS:

  - Flexbox for layout & centering
  - Responsive margins/padding
  - Card shadows & rounded corners
  - Hover effects for buttons

---

### **6. Future Improvements**

- Show humidity, precipitation, UV index
- Add daily/weekly forecast
- Browser geolocation for current location detection
- Animated backgrounds based on weather
- Advanced weather icons mapping

---

### **7. Running Locally**

```bash
# Clone repository
git clone <repo-url>
cd weather-app

# Install dependencies
npm install

# Run dev server
npm run dev

# Open browser
http://localhost:5173
```

---

### **8. Submission Notes**

- **Level 1 (50%)** → ChatGPT conversation link
- **Level 2 (30%)** → Live app URL
- **Level 3 (20%)** → GitHub repository with this README

This README ensures your **Level 3 submission is complete, professional, and easy to follow**.
