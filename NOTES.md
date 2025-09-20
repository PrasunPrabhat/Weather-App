---

# `NOTES.md` – Weather Now 🌤️

---

## **Section 1: Code Sharing & Project Structure**

This section explains **how the code is organized**, what each file/component does, and how everything interacts.

### **1. Project Structure**

```
weather-app/
 ├─ public/
 │   └─ favicon.ico
 ├─ src/
 │   ├─ components/
 │   │   ├─ SearchBar.jsx      # Input for city + search button
 │   │   ├─ WeatherCard.jsx    # Displays current weather with icons
 │   │   ├─ Error.jsx          # Error message display
 │   │   └─ Loader.jsx         # Loading spinner
 │   ├─ App.jsx                # Main app logic & state management
 │   ├─ index.css              # Tailwind CSS directives & styling
 │   └─ main.jsx               # React DOM rendering
 ├─ .gitignore
 ├─ index.html
 ├─ package.json
 ├─ tailwind.config.js
 └─ postcss.config.js
```

---

### **2. Component Overview**

#### **SearchBar.jsx**

* Provides an input box for the user to type a city.
* Includes a search button.
* Props:

  * `city` → current city value
  * `setCity` → setter function for state
  * `handleSearch` → triggers API fetch

---

#### **WeatherCard.jsx**

* Displays the current weather in a clean card.
* Features:

  * Temperature
  * Wind speed and **wind direction** (compass)
  * Weather icons via `react-icons/wi`
* Uses `getWeatherIcon(code)` to map Open-Meteo `weathercode` to a visual icon.
* Uses `getWindDirection(deg)` to convert degrees → N/NE/E/SE/S/SW/W/NW.

---

#### **Error.jsx**

* Shows error messages (e.g., city not found, network errors).
* Props:

  * `message` → error string

---

#### **Loader.jsx**

* Simple animated spinner to indicate loading state.
* Shown while API calls are in progress.

---

### **3. App.jsx Overview**

* **State Management**:

  * `city` → user input
  * `weatherData` → stores fetched weather
  * `loading` → boolean for spinner
  * `error` → error messages

* **API Calls**:

  1. **Geocoding API** → get latitude/longitude from city name
     `https://geocoding-api.open-meteo.com/v1/search?name={city}`
  2. **Weather API** → get current weather for coordinates
     `https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current_weather=true`

* **Flow**:

  1. User enters city → clicks search.
  2. `handleSearch()` fetches geocode.
  3. Fetch current weather using coordinates.
  4. Show `WeatherCard` or `Error` based on response.

---

### **4. Styling**

* Tailwind CSS used for:

  * Layout: flex, margins, padding, centering
  * Responsive design
  * Buttons and hover states
  * Card shadows & rounded corners
* Ensures **mobile-friendly UI** without extra CSS files.

---

### **5. Additional Libraries**

* **React Icons** → weather icons, wind/humidity visuals.
* **No external state management** (React built-in `useState` is sufficient).
* **No authentication/API keys needed** (Open-Meteo is public).

---

## **Section 2: Deep Dive Notes**

This section explains the **project concept, tech choices, user story, features, and submission notes**.

---

### **Project Title**

**Weather Now 🌤️**

---

### **Project Description**

A responsive and user-friendly weather application for **outdoor enthusiasts**. Users can quickly search for any city and view the **current weather**, including temperature, wind speed/direction, and weather conditions with icons. The app emphasizes **clean UI, modular components, and interactive visuals**.

---

### **User Story**

* **Persona:** Jamie, outdoor enthusiast
* **Need:** Quickly check the current weather for any city before heading outside.
* **Goal:** A minimal, fast-loading, intuitive interface showing the most relevant weather info.

---

### **Tech Stack**

* **Framework:** React + Vite (JavaScript)
* **Styling:** Tailwind CSS
* **Icons:** React Icons (Weather Icons – `react-icons/wi`)
* **API:** Open-Meteo (current weather + geocoding)
* **State Management:** React `useState`
* **Hosting:** Free live hosting (CodeSandbox / StackBlitz / Vercel)

---

### **Features**

1. **City Search**

   * Enter city name → fetch current weather.
2. **Weather Display**

   * Temperature (°C)
   * Weather icon based on `weathercode`
   * Wind speed + compass direction
3. **Error Handling**

   * City not found
   * Network errors
4. **Loading State**

   * Spinner while API fetch in progress
5. **Responsive UI**

   * Works on desktop and mobile
6. **Modular Components**

   * Clean separation: `SearchBar`, `WeatherCard`, `Error`, `Loader`

---

### **How to Run Locally**

```bash
# Clone repository
git clone <repo-url>
cd weather-app

# Install dependencies
npm install

# Run dev server
npm run dev

# Open in browser
http://localhost:5173
```

---

### **Future Improvements**

* Add **humidity, precipitation, UV index** in the card.
* Show **daily/weekly forecast**.
* Browser **geolocation** to auto-detect current location.
* More detailed **weather icons mapping** for all weather codes.
* Animated background based on weather (rainy/sunny/night).

---

### **Screenshots (Optional)**

![Weather App Screenshot](./weather-app.png)

---


