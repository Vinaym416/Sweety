import { useState } from 'react';
import Alert from '@/components/common/Alert';
import Button from '@/components/common/Button';
import Modal from '@/components/common/Modal';
import { GLUCOSE_UNIT, getSlotLabel } from '@/constants/readings';
import { formatShortDate } from '@/utils/date';
export default function DeleteReadingDialog({ reading, onConfirm, onClose }) {
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState('');
    async function handleDelete() {
        setDeleting(true);
        setError('');
        try {
            await onConfirm(reading);
        }
        catch (err) {
            setError(err.message);
            setDeleting(false);
        }
    }
    return (<Modal open={Boolean(reading)} title="Delete reading?" onClose={onClose}>
      {reading && (<div className="space-y-4">
          <Alert>{error}</Alert>
          <p className="text-sm text-muted-foreground">
            This will remove the <strong className="text-foreground">{getSlotLabel(reading.slot)}</strong> reading of{' '}
            <strong className="text-foreground">
              {reading.value} {GLUCOSE_UNIT}
            </strong>{' '}
            on {formatShortDate(reading.date)}.
          </p>
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button variant="secondary" onClick={onClose} disabled={deleting}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete} loading={deleting}>
              Delete
            </Button>
          </div>
        </div>)}
    </Modal>);
}
