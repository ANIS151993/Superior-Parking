export const business = {
  name: 'Superior Parking',
  site: 'https://superiorparking.net',
  district: 'Downtown Bakersfield',
  address: {
    street: '1415 18th St, Suites 318',
    city: 'Bakersfield',
    state: 'CA',
    zip: '93301',
    country: 'US',
    entranceConfirmed: false,
  },
  phone: { label: '(661) 302-1268', number: '+16613021268' },
  email: { address: 'superiorparkingusa@gmail.com', confirmed: false },
  hours: { reported: '9:00 AM–11:30 PM', confirmed: false, weeklySchedule: null, timeZone: 'America/Los_Angeles' },
  ratesConfirmed: false,
  rates: [
    { id: 'hourly', label: 'Regular hourly', cents: 250, unit: '/ hour', description: 'For errands and short visits.' },
    { id: 'lunch', label: 'Lunch', cents: 500, unit: '/ hour', description: 'Call to ask when the lunch rate applies.' },
    { id: 'evening', label: 'After 5 PM', cents: 1000, unit: '', description: 'Call to confirm how this rate is charged.' },
    { id: 'monthly', label: 'Monthly', cents: 7000, unit: '/ month', description: 'For regular trips downtown.' },
  ],
} as const;

export const regularRate = business.rates[0];
export const monthlyRate = business.rates[3];
