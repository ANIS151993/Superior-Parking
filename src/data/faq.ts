import { business, monthlyRate } from './business';
import { address } from '../lib/links';
import { priceLabel } from '../lib/pricing';

export const faq = [
  { question: 'What are the current parking hours?', answer: business.hours.confirmed ? business.hours.reported : 'Please call before visiting to confirm the hours for your day.' },
  { question: 'Where is the garage?', answer: `The listed address is ${address}.${business.address.entranceConfirmed ? '' : ' Please call to confirm the vehicle entrance before driving over.'}` },
  { question: 'How do I ask about monthly parking?', answer: `Call ${business.phone.label} to ask about monthly parking. The listed rate is ${priceLabel(monthlyRate.cents)} a month. Ask about current rates, terms and availability.` },
  { question: 'How do I pay for parking?', answer: 'Call before you visit to ask about payment options, or check with garage staff when you arrive.' },
];
