import { describe, expect, it } from 'vitest';
import { validateReading, validateGlucoseValue } from '@/utils/readingRules';
import { summarizeReadings } from '@/utils/stats';
import { previousMonthRange, startOfMonth } from '@/utils/date';
const today = '2026-11-30';
const r = (slot, id = slot) => ({ id, date: '2026-11-20', slot, value: 100 });
describe('reading rules', () => {
    it('requires a value', () => expect(validateGlucoseValue('')).toMatch(/required/));
    it('rejects decimals', () => expect(validateGlucoseValue('120.5')).toMatch(/whole number/));
    it('enforces 40–600', () => {
        expect(validateGlucoseValue('39')).toMatch(/between/);
        expect(validateGlucoseValue('601')).toMatch(/between/);
        expect(validateGlucoseValue('40')).toBeNull();
        expect(validateGlucoseValue('600')).toBeNull();
    });
    it('rejects future dates', () => {
        const e = validateReading({ date: '2026-12-01', slot: 'after_lunch', value: '100' }, [], { today });
        expect(e.date).toMatch(/Future/);
    });
    it('allows one reading per slot per date', () => {
        const e = validateReading({ date: '2026-11-20', slot: 'after_lunch', value: '100' }, [r('after_lunch')], { today });
        expect(e.slot).toBeTruthy();
    });
    it('lets an edit keep its own slot', () => {
        const e = validateReading({ date: '2026-11-20', slot: 'after_lunch', value: '120' }, [r('after_lunch')], {
            today,
            editingId: 'after_lunch',
        });
        expect(e).toEqual({});
    });
    it('caps a day at four readings', () => {
        const four = ['morning_fasting', 'after_breakfast', 'after_lunch', 'after_dinner'].map((s) => r(s));
        const e = validateReading({ date: '2026-11-20', slot: 'after_dinner', value: '100' }, four, { today });
        expect(e.form).toMatch(/maximum/);
    });
});
describe('report maths', () => {
    it('rounds the average to one decimal', () => {
        expect(summarizeReadings([{ value: 100 }, { value: 101 }, { value: 101 }]).average).toBe(100.7);
    });
    it('returns zero total when empty', () => expect(summarizeReadings([]).total).toBe(0));
    it('month-to-date starts on the 1st', () => expect(startOfMonth('2026-11-17')).toBe('2026-11-01'));
    it('previous month is the full calendar month', () => {
        expect(previousMonthRange('2026-03-15')).toEqual({ from: '2026-02-01', to: '2026-02-28' });
        expect(previousMonthRange('2026-01-10')).toEqual({ from: '2025-12-01', to: '2025-12-31' });
    });
});
