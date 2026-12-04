/* Mock weather data, standing in for a real weather API.
   The keys have no spaces so they can be used as lookup ids; CityList keeps a
   separate display label for each one. */
export const weatherData = {
  NewYork: {
    summary: 'Sunny, 25°C',
    details: 'Clear skies throughout the day with mild temperatures.',
  },
  London: {
    summary: 'Cloudy, 18°C',
    details: 'Overcast with occasional light rain in the afternoon.',
  },
  Tokyo: {
    summary: 'Rainy, 22°C',
    details: 'Continuous rain expected throughout the day.',
  },
}

/* The ids above paired with the names people actually read. */
export const cities = [
  { id: 'NewYork', label: 'New York' },
  { id: 'London', label: 'London' },
  { id: 'Tokyo', label: 'Tokyo' },
]
