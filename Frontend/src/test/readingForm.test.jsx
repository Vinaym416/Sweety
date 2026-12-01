// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ReadingForm from '@/components/readings/ReadingForm';
import { todayISO } from '@/utils/date';

afterEach(cleanup);

describe('ReadingForm', () => {
    it('shows required field errors and does not submit invalid values', async () => {
        const onSubmit = vi.fn();
        render(<ReadingForm onSubmit={onSubmit} onCancel={vi.fn()}/>);

        fireEvent.click(screen.getByRole('button', { name: 'Save' }));

        expect(await screen.findByText('Select a time slot.')).toBeInTheDocument();
        expect(screen.getByText('Glucose value is required.')).toBeInTheDocument();
        expect(onSubmit).not.toHaveBeenCalled();
    });

    it('submits a valid reading with a numeric glucose value', async () => {
        const onSubmit = vi.fn().mockResolvedValue(undefined);
        render(<ReadingForm onSubmit={onSubmit} onCancel={vi.fn()}/>);

        fireEvent.change(screen.getByLabelText('Date'), { target: { value: todayISO() } });
        fireEvent.change(screen.getByLabelText('Time slot'), { target: { value: 'after_lunch' } });
        fireEvent.change(screen.getByLabelText('Glucose value (mg/dl)'), { target: { value: '120' } });
        fireEvent.click(screen.getByRole('button', { name: 'Save' }));

        await waitFor(() => {
            expect(onSubmit).toHaveBeenCalledWith({
                date: todayISO(),
                slot: 'after_lunch',
                value: 120,
            });
        });
    });

    it('shows server field errors on the matching input', async () => {
        const onSubmit = vi.fn().mockRejectedValue(Object.assign(new Error('Invalid reading.'), {
            fieldErrors: { slot: 'A reading already exists for this time slot.' },
        }));
        render(<ReadingForm
          initialValues={{ date: todayISO(), slot: 'after_lunch', value: 120 }}
          onSubmit={onSubmit}
          onCancel={vi.fn()}
        />);

        fireEvent.click(screen.getByRole('button', { name: 'Save' }));

        expect(await screen.findByText('A reading already exists for this time slot.')).toBeInTheDocument();
        expect(screen.getByLabelText('Time slot')).toHaveAttribute('aria-invalid', 'true');
    });
});