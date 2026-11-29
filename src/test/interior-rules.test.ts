import { describe, it, expect } from 'vitest';
import { roomInputSchema, catalogueTotals } from '@/features/interior/rules';
const input = { photo: 'data:image/jpeg;base64,YWJj', room: 'Гостиная', budget: 300000, style: 'Скандинавский', categories: ['Диван', 'Пол'], dimensions: '', city: 'Алматы', adjustment: '' };
describe('Interior rules', () => {
  it('accepts JPG photos', () => expect(roomInputSchema.safeParse(input).success).toBe(true));
  it('accepts PNG photos', () => expect(roomInputSchema.safeParse({ ...input, photo: 'data:image/png;base64,YWJj' }).success).toBe(true));
  it('rejects documents', () => expect(roomInputSchema.safeParse({ ...input, photo: 'data:application/pdf;base64,YWJj' }).success).toBe(false));
  it('allows several selected categories', () => expect(roomInputSchema.parse(input).categories).toEqual(['Диван', 'Пол']));
  it('allows dimensions to be omitted', () => expect(roomInputSchema.parse(input).dimensions).toBe(''));
  it('does not invent totals or budget remainder without verified prices', () => expect(catalogueTotals(null, 300000)).toEqual({ total: null, remaining: null }));
  it('calculates a remainder only from supplied prices', () => expect(catalogueTotals([100000, 50000], 300000)).toEqual({ total: 150000, remaining: 150000 }));
});
