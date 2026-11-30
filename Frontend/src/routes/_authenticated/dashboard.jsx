import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { CalendarDays, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import Button from '@/components/common/Button';
import Modal from '@/components/common/Modal';
import { DashboardSkeleton } from '@/components/common/Skeleton';
import StateMessage from '@/components/common/StateMessage';
import DateSelector from '@/components/readings/DateSelector';
import DeleteReadingDialog from '@/components/readings/DeleteReadingDialog';
import ReadingForm from '@/components/readings/ReadingForm';
import ReadingList from '@/components/readings/ReadingList';
import SummaryCards from '@/components/readings/SummaryCards';
import { MAX_READINGS_PER_DAY } from '@/constants/readings';
import { useAuth } from '@/context/AuthContext';
import { useSelectedDate } from '@/context/SelectedDateContext';
import { useReadings } from '@/hooks/useReadings';
import { createReading, deleteReading, updateReading } from '@/services/readingService';
import { formatLongDate } from '@/utils/date';
import { summarizeReadings } from '@/utils/stats';
export const Route = createFileRoute('/_authenticated/dashboard')({
    validateSearch: (search) => (search.add === true || search.add === 'true' ? { add: true } : {}),
    head: () => ({
        meta: [
            { title: 'Dashboard — Sweety' },
            { name: 'description', content: 'Your daily blood glucose readings and summary.' },
            { property: 'og:title', content: 'Dashboard — Sweety' },
            { property: 'og:description', content: 'Your daily blood glucose readings and summary.' },
            { property: 'og:type', content: 'website' },
            { name: 'twitter:card', content: 'summary' },
        ],
    }),
    component: DashboardPage,
});
function DashboardPage() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const { add } = Route.useSearch();
    const { selectedDate, setSelectedDate } = useSelectedDate();
    const { readings, loading, error, reload } = useReadings(selectedDate);
    const [formState, setFormState] = useState(null); // { mode: 'add' | 'edit', reading?, initial }
    const [toDelete, setToDelete] = useState(null);
    const firstName = user.fullName.split(' ')[0];
    const dayFull = readings.length >= MAX_READINGS_PER_DAY;
    useEffect(() => {
        if (!add)
            return;
        if (!dayFull)
            setFormState({ mode: 'add', initial: { date: selectedDate, slot: '' } });
        navigate({ to: '/dashboard', search: {}, replace: true });
    }, [add, dayFull, navigate, selectedDate]);
    const openAdd = (slot = '') => setFormState({ mode: 'add', initial: { date: selectedDate, slot } });
    const openEdit = (reading) => setFormState({ mode: 'edit', reading, initial: reading });
    const closeForm = () => setFormState(null);
    async function handleSave(values) {
        const saved = formState.mode === 'edit' ? await updateReading(formState.reading.id, values) : await createReading(values);
        setFormState(null);
        if (saved?.date && saved.date !== selectedDate)
            setSelectedDate(saved.date);
        else
            reload();
    }
    async function handleDelete(reading) {
        await deleteReading(reading.id);
        setToDelete(null);
        reload();
    }
    return (<>
      <div className="relative mb-8 overflow-hidden rounded-3xl bg-linear-to-br from-primary to-secondary p-6 text-primary-foreground shadow-xl shadow-primary/20 animate-in fade-in zoom-in-95 duration-500 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary-foreground/10" aria-hidden="true"/>
        <div className="pointer-events-none absolute -bottom-20 right-24 h-40 w-40 rounded-full bg-primary-foreground/10" aria-hidden="true"/>
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="text-sm font-medium opacity-80">Good to see you</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">Welcome, {firstName}</h1>
            <p className="mt-2 inline-flex items-center gap-1.5 text-sm opacity-90 ">
              <CalendarDays className="h-4 w-4 " aria-hidden="true"/>
              {formatLongDate(selectedDate)}
            </p>
          </div>
          <div className=" flex-wrap items-center gap-2 rounded-2xl bg-card p-2 text-foreground shadow-lg hidden lg:inline-flex">
            <DateSelector  className="hidden lg:inline-flex" value={selectedDate} onChange={setSelectedDate}/>
            <Button className="hidden lg:inline-flex" onClick={() => openAdd()} disabled={dayFull} title={dayFull ? 'All four slots are filled' : undefined}>
              <Plus className="h-4 w-4"/> Add reading
            </Button>
          </div>
        </div>
      </div>

      {error ? (<StateMessage type="error" title="Couldn't load readings" message={error} actionLabel="Try again" onAction={reload}/>) : loading ? (<DashboardSkeleton />) : (<div className="space-y-8">
          <section aria-labelledby="summary-heading">
            <h2 id="summary-heading" className="mb-3 text-lg font-semibold text-foreground">
              Day summary
            </h2>
            {readings.length === 0 ? (<StateMessage type="empty" title="No readings for this day" message="Add your first reading to see the highest, lowest and average values." actionLabel="Add reading" onAction={() => openAdd()}/>) : (<SummaryCards summary={summarizeReadings(readings)}/>)}
          </section>

          <section aria-labelledby="slots-heading">
            <div className="mb-3 flex items-baseline justify-between gap-2">
              <h2 id="slots-heading" className="text-lg font-semibold text-foreground">
                Daily readings
              </h2>
              <span className="text-sm text-muted-foreground">
                {readings.length} of {MAX_READINGS_PER_DAY} slots
              </span>
            </div>
            <ReadingList readings={readings} onAdd={openAdd} onEdit={openEdit} onDelete={setToDelete}/>
          </section>
        </div>)}

      <Modal open={Boolean(formState)} title={formState?.mode === 'edit' ? 'Edit reading' : 'Add reading'} onClose={closeForm}>
        {formState && (<ReadingForm key={formState.reading?.id ?? 'new'} initialValues={formState.initial} submitLabel={formState.mode === 'edit' ? 'Save changes' : 'Save'} onSubmit={handleSave} onCancel={closeForm}/>)}
      </Modal>

      <DeleteReadingDialog reading={toDelete} onConfirm={handleDelete} onClose={() => setToDelete(null)}/>
    </>);
}
