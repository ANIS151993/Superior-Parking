import { describe, expect, it } from 'vitest';
import { business, monthlyRate, regularRate } from '../../src/data/business';
import { address, directions, email, telephone } from '../../src/lib/links';
import { dollars, estimateParking } from '../../src/lib/pricing';
import { businessSchema } from '../../src/lib/seo';

describe('parking estimates', () => {
  it('uses integer cents for the configured rate', () => {
    expect(estimateParking('hourly', '3')).toBe(regularRate.cents * 3);
    expect(estimateParking('monthly', '2')).toBe(monthlyRate.cents * 2);
    expect(dollars(250)).toBe('$2.50');
    expect(dollars(estimateParking('hourly', '0') ?? -1)).toBe('$0.00');
  });

  it.each(['', ' ', '-1', '1.5', '1e1', '25', '9007199254740992'])('rejects invalid hours (%s)', (input) => {
    expect(estimateParking('hourly', input)).toBeNull();
  });

  it('validates the upper limits independently', () => {
    expect(estimateParking('hourly', '24')).toBe(6000);
    expect(estimateParking('monthly', '12')).toBe(84000);
    expect(estimateParking('monthly', '13')).toBeNull();
  });
});

describe('business details', () => {
  it('builds contact links and a map query from the supplied data', () => {
    expect(telephone).toBe(`tel:${business.phone.number}`);
    expect(email).toBe(`mailto:${business.email.address}`);
    const url = new URL(directions);
    expect(url.origin + url.pathname).toBe('https://www.google.com/maps/search/');
    expect(url.searchParams.get('query')).toBe(address);
  });

  it('keeps confirmation flags and structured data consistent with the handoff', () => {
    expect(business.hours.confirmed).toBe(false);
    expect(business.address.entranceConfirmed).toBe(false);
    expect(business.email.confirmed).toBe(false);
    expect(business.rates.map(({ cents }) => cents)).toEqual([250, 500, 1000, 7000]);
    expect(businessSchema).not.toHaveProperty('openingHours');
    expect(businessSchema).not.toHaveProperty('aggregateRating');
    expect(businessSchema).not.toHaveProperty('geo');
    expect(businessSchema).not.toHaveProperty('priceRange');
  });
});
