# React Weather App

React State Management and Event Handling, Lesson 3 — Practice.

A small app that lists three cities, loads a mock forecast for whichever one
you pick, and scrolls to the detailed outlook on demand. Built to practise
`useEffect` and `useRef` together.

## Structure

| File | Role |
| --- | --- |
| `src/App.jsx` | Owns the selected city and passes it to the children |
| `src/CityList.jsx` | Lists the cities and reports clicks upward |
| `src/CityForecast.jsx` | Loads and shows the forecast for the selected city |
| `src/weatherData.js` | The mock weather data and the city labels |

`App` holds the only shared state. `CityList` reports a click through
`onSelectCity`, and `CityForecast` receives the selection as a prop, so neither
child knows the other exists.

## The two hooks

**`useEffect`** runs whenever `city` changes. It sets a loading state, waits
500 ms to imitate a network call, then stores that city's data. Its cleanup
clears the timer and sets a `cancelled` flag, so a slow response for a city you
have already navigated away from cannot overwrite the current one.

**`useRef`** holds a reference to the detailed outlook section. The "View
details" button calls `scrollIntoView` on it. A ref is right here rather than
state because changing it should not cause a re-render.

## Extensions

All three are included:

- **Invalid city names.** If a city has no entry in `weatherData`, the app
  shows "No forecast found" instead of a blank panel.
- **Back button.** Clears the selection and returns to the city list.
- **Styling.** One CSS file per component.

## Running it

```
npm install
npm run dev
```

Then open the URL Vite prints, usually http://localhost:5173.
