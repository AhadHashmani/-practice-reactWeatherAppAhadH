import { useState, useEffect, useRef } from 'react'
import { weatherData, cities } from './weatherData'
import './CityForecast.css'

/* CityForecast
 *
 * Shows the forecast for whichever city App has selected.
 *
 * Props:
 *   city      the selected city id
 *   onBack    () => void, clears the selection back in App
 *
 * Two hooks do the work here:
 *   useEffect runs every time `city` changes and simulates fetching that
 *     city's weather.
 *   useRef holds a handle on the details section so the View details button
 *     can scroll to it.
 */
function CityForecast({ city, onBack }) {
  const [forecast, setForecast] = useState(null)
  const [loading, setLoading] = useState(true)

  // useRef gives a stable handle on a DOM node across renders. Changing it
  // does not re-render, which is exactly what you want for scrolling.
  const detailsRef = useRef(null)

  useEffect(() => {
    setLoading(true)
    setForecast(null)

    /* `cancelled` guards against a stale response. If you click London and
       then Tokyo quickly, the first timer still fires; without this flag it
       would overwrite Tokyo's forecast with London's. */
    let cancelled = false

    const timer = setTimeout(() => {
      if (cancelled) return
      // weatherData[city] is undefined for a city with no entry, which is
      // what the fallback below checks for.
      setForecast(weatherData[city] ?? null)
      setLoading(false)
    }, 500)

    // The cleanup runs before the next effect and when the component
    // unmounts, so no timer is left running.
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [city])

  function handleViewDetails() {
    // scrollIntoView is called on the node useRef is pointing at
    detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const label = cities.find((entry) => entry.id === city)?.label ?? city

  return (
    <section className="forecast">
      <button type="button" className="forecast__back" onClick={onBack}>
        &larr; Back to cities
      </button>

      {loading ? (
        <p className="forecast__loading">Loading the forecast for {label}…</p>
      ) : !forecast ? (
        /* Extension: a city with no entry in weatherData */
        <p className="forecast__error">
          No forecast found for &ldquo;{label}&rdquo;. Try New York, London or Tokyo.
        </p>
      ) : (
        <>
          <h2 className="forecast__city">{label}</h2>
          <p className="forecast__summary">{forecast.summary}</p>

          <button type="button" className="forecast__details-btn" onClick={handleViewDetails}>
            View details
          </button>

          {/* useRef points at this section */}
          <div className="forecast__details" ref={detailsRef}>
            <h3>Detailed outlook</h3>
            <p>{forecast.details}</p>
          </div>
        </>
      )}
    </section>
  )
}

export default CityForecast
