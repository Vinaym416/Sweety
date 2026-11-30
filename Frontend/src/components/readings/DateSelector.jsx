import { ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '@/components/common/Button';
import { fieldClass } from '@/components/common/fieldStyles';
import { cn } from '@/lib/utils';
import { addDays, isValidISODate, todayISO } from '@/utils/date';
export default function DateSelector({ value, onChange, id = 'selected-date', className }) {
    const today = todayISO();
    const isToday = value >= today;
    function handleInput(e) {
        const next = e.target.value;
        if (isValidISODate(next) && next <= today)
            onChange(next);
    }
    return (<div className={cn('flex items-center gap-2', className)}>
      <label htmlFor={id} className="sr-only">
        Select date
      </label>
      <Button variant="secondary" size="icon" aria-label="Previous day" onClick={() => onChange(addDays(value, -1))}>
        <ChevronLeft className="h-4 w-4"/>
      </Button>
      <input id={id} type="date" value={value} max={today} onChange={handleInput} className={`${fieldClass(false)} h-9 w-auto min-w-0`}/>
      <Button variant="secondary" size="icon" aria-label="Next day" disabled={isToday} onClick={() => onChange(addDays(value, 1))}>
        <ChevronRight className="h-4 w-4"/>
      </Button>
      {!isToday && (<Button variant="ghost" size="sm" onClick={() => onChange(today)}>
          Today
        </Button>)}
    </div>);
}
