import { business } from '../data/business';

const { street, city, state, zip } = business.address;
export const address = `${street}, ${city}, ${state} ${zip}`;
export const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
export const telephone = `tel:${business.phone.number}`;
export const email = `mailto:${business.email.address}`;
