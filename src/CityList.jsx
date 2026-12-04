import { cities } from './weatherData'
import './CityList.css'

/* CityList
 *
 * Lists the cities and tells its parent which one was clicked. It holds no
 * state of its own: App owns the selection, this component only reports a
 * click through the onSelectCity prop.
 *
 * Props:
 *   selectedCity   the id currently selected, or null
 *   onSelectCity   (cityId) => void
 */
function CityList({ selectedCity, onSelectCity }) {
  return (
    <section className="city-list">
      <h2>Choose a city</h2>

      <ul className="city-list__items">
        {cities.map((city) => (
          <li key={city.id}>
            <button
              type="button"
              className={
                city.id === selectedCity
                  ? 'city-list__button city-list__button--active'
                  : 'city-list__button'
              }
              /* aria-pressed tells a screen reader which city is showing */
              aria-pressed={city.id === selectedCity}
              onClick={() => onSelectCity(city.id)}
            >
              {city.label}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default CityList
