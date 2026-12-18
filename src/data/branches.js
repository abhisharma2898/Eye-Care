// Real branch details for Bhardwaj Eye Care. Add a branch by appending an object.

// PLACEHOLDER — clinic hours are not confirmed yet. Replace `open`/`close` ("HH:MM", 24h) per day
// and set `hoursConfirmed: true` on the branch. A null open means closed.
const HOURS_TO_BE_CONFIRMED = [
  { day: 'Monday', dayIndex: 1, open: null, close: null },
  { day: 'Tuesday', dayIndex: 2, open: null, close: null },
  { day: 'Wednesday', dayIndex: 3, open: null, close: null },
  { day: 'Thursday', dayIndex: 4, open: null, close: null },
  { day: 'Friday', dayIndex: 5, open: null, close: null },
  { day: 'Saturday', dayIndex: 6, open: null, close: null },
  { day: 'Sunday', dayIndex: 0, open: null, close: null },
]

export const branchSeeds = [
  {
    city: 'Jaipur',
    order: 1,
    address: 'S.No. 12-13, Akshat Govind Dham, Extension Shyam Nagar, Nadi Ka Phatak, Benad Road, Jhotwara, Jaipur',
    landmark: 'Nadi Ka Phatak, Benad Road, Jhotwara',
    region: 'Rajasthan',
    phone: '+91 7378183575',
    hours: HOURS_TO_BE_CONFIRMED,
    hoursConfirmed: false,
  },
  {
    city: 'Chomu',
    order: 2,
    address: 'Mahindra Complex, Behind Government Hospital Chomu, Chomu',
    landmark: 'Near Ruchika Sonography / Astha Medical',
    region: 'Rajasthan',
    postal: '303702',
    phone: '+91 8239922510',
    hours: HOURS_TO_BE_CONFIRMED,
    hoursConfirmed: false,
  },
]
