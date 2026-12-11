// Suburbs we "deliver" to. `eta` is the typical express window in minutes.
export const deliveryAreas = [
  { suburb: 'Sandton', city: 'Johannesburg', code: '2196', eta: 60 },
  { suburb: 'Rosebank', city: 'Johannesburg', code: '2196', eta: 60 },
  { suburb: 'Fourways', city: 'Johannesburg', code: '2191', eta: 75 },
  { suburb: 'Bryanston', city: 'Johannesburg', code: '2191', eta: 60 },
  { suburb: 'Centurion', city: 'Pretoria', code: '0157', eta: 75 },
  { suburb: 'Menlyn', city: 'Pretoria', code: '0181', eta: 60 },
  { suburb: 'Sea Point', city: 'Cape Town', code: '8005', eta: 60 },
  { suburb: 'Claremont', city: 'Cape Town', code: '7708', eta: 60 },
  { suburb: 'Stellenbosch', city: 'Western Cape', code: '7600', eta: 90 },
  { suburb: 'Umhlanga', city: 'Durban', code: '4319', eta: 60 },
  { suburb: 'Ballito', city: 'KwaZulu-Natal', code: '4420', eta: 90 },
  { suburb: 'Durban North', city: 'Durban', code: '4051', eta: 75 },
]

export const defaultArea = deliveryAreas[0]
