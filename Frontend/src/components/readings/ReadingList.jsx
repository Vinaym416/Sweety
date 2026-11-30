import { Clock, Pencil, Plus, Trash2 } from 'lucide-react';
import Button from '@/components/common/Button';
import { GLUCOSE_UNIT, SLOTS } from '@/constants/readings';
import { formatDateTime } from '@/utils/date';
function SlotCard({ slot, reading, onAdd, onEdit, onDelete, index }) {
    return (<div style={{ animationDelay: `${index * 80}ms` }} className={`relative flex flex-col overflow-hidden rounded-2xl border bg-card p-4 transition-all duration-300 animate-in fade-in slide-in-from-bottom-3 fill-mode-both hover:-translate-y-0.5 hover:shadow-lg sm:p-5 ${reading ? 'border-border shadow-xs hover:shadow-primary/10' : 'border-dashed border-border bg-muted/40'}`}>
      {reading && <span className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-primary to-secondary" aria-hidden="true"/>}
      <div className="flex items-center justify-between gap-2">
        <h3 className="truncate text-sm font-semibold text-foreground">{slot.label}</h3>
        <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${reading ? 'bg-primary-soft text-primary' : 'bg-muted text-muted-foreground'}`}>
          {reading ? 'Recorded' : 'Empty'}
        </span>
      </div>

      {reading ? (<>
          <p className="mt-3 text-3xl font-bold tracking-tight text-foreground">
            {reading.value}
            <span className="ml-1 text-sm font-medium text-muted-foreground">{GLUCOSE_UNIT}</span>
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" aria-hidden="true"/>
            {formatDateTime(reading.recordedAt)}
          </p>
          <div className="mt-4 flex gap-2">
            <Button variant="secondary" size="sm" onClick={() => onEdit(reading)} aria-label={`Edit ${slot.label} reading`}>
              <Pencil className="h-3.5 w-3.5"/> Edit
            </Button>
            <Button variant="dangerGhost" size="sm" onClick={() => onDelete(reading)} aria-label={`Delete ${slot.label} reading`}>
              <Trash2 className="h-3.5 w-3.5"/> Delete
            </Button>
          </div>
        </>) : (<>
          <p className="mt-3 text-sm text-muted-foreground">No reading yet for this slot.</p>
          <div className="mt-auto pt-4">
            <Button variant="ghost" size="sm" onClick={() => onAdd(slot.id)} aria-label={`Add ${slot.label} reading`}>
              <Plus className="h-3.5 w-3.5"/> Add reading
            </Button>
          </div>
        </>)}
    </div>);
}
// Always shows the four daily slots, filled or empty.
export default function ReadingList({ readings, onAdd, onEdit, onDelete }) {
    return (<div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
      {SLOTS.map((slot, index) => (<SlotCard key={slot.id} index={index} slot={slot} reading={readings.find((r) => r.slot === slot.id)} onAdd={onAdd} onEdit={onEdit} onDelete={onDelete}/>))}
    </div>);
}
