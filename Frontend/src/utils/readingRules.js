import { GLUCOSE_MAX, GLUCOSE_MIN, MAX_READINGS_PER_DAY, SLOT_IDS, getSlotLabel, } from '@/constants/readings';
import { formatShortDate, isFutureDate, isValidISODate, todayISO } from './date';
export function validateGlucoseValue(raw) {
    const text = String(raw ?? '').trim();
    if (text === '')
        return 'Glucose value is required.';
    if (!/^\d+$/.test(text))
        return 'Enter a whole number (no decimals or letters).';
    const n = Number(text);
    if (n < GLUCOSE_MIN || n > GLUCOSE_MAX) {
        return `Value must be between ${GLUCOSE_MIN} and ${GLUCOSE_MAX} mg/dl.`;
    }
    return null;
}
// Field-level checks that need no other readings.
export function validateReadingFields({ date, slot, value }, today = todayISO()) {
    const errors = {};
    if (!date)
        errors.date = 'Date is required.';
    else if (!isValidISODate(date))
        errors.date = 'Enter a valid date.';
    else if (isFutureDate(date, today))
        errors.date = 'Future dates are not allowed.';
    if (!slot)
        errors.slot = 'Select a time slot.';
    else if (!SLOT_IDS.includes(slot))
        errors.slot = 'Select a valid time slot.';
    const valueError = validateGlucoseValue(value);
    if (valueError)
        errors.value = valueError;
    return errors;
}
// Rules that depend on the readings already saved for that date.
export function validateDailyLimits({ date, slot }, readingsOnDate, editingId = null) {
    const others = readingsOnDate.filter((r) => r.date === date && r.id !== editingId);
    if (others.length >= MAX_READINGS_PER_DAY) {
        return {
            form: `You already have ${MAX_READINGS_PER_DAY} readings on ${formatShortDate(date)}. That is the daily maximum.`,
        };
    }
    if (others.some((r) => r.slot === slot)) {
        return {
            slot: `A "${getSlotLabel(slot)}" reading already exists on ${formatShortDate(date)}. Edit that reading instead.`,
        };
    }
    return {};
}
export function validateReading(input, readingsOnDate, { editingId = null, today = todayISO() } = {}) {
    const fieldErrors = validateReadingFields(input, today);
    if (Object.keys(fieldErrors).length > 0)
        return fieldErrors;
    return validateDailyLimits(input, readingsOnDate, editingId);
}
