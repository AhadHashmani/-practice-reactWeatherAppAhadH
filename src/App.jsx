import { useState } from 'react'
import CityList from './CityList'
import CityForecast from './CityForecast'
import './App.css'

/* App
 *
 * Owns the one piece of shared state: which city is selected. CityList reports
 * clicks up, CityForecast receives the selection down as a prop. Neither child
 * knows about the other.
 */
function App() {
  const [selectedCity, setSelectedCity] = useState(null)

  return (
    <div className="app">
      <header className="app__header">
        <h1>Weather</h1>
        <p className="app__sub">Pick a city to see its forecast.</p>
      </header>

      <CityList selectedCity={selectedCity} onSelectCity={setSelectedCity} />

      {/* Conditional rendering: the forecast only exists once a city is picked.
          The key prop remounts CityForecast when the city changes, so its
          loading state starts fresh each time. */}
      {selectedCity && (
        <CityForecast
          key={selectedCity}
          city={selectedCity}
          onBack={() => setSelectedCity(null)}
        />
      )}
    </div>
  )
}

export default App
