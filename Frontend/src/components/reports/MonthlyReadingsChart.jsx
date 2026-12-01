import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { GLUCOSE_UNIT, SLOTS, getSlotLabel } from '@/constants/readings';
import { useIsMobile } from '@/hooks/use-mobile';

const DAY_MS = 24 * 60 * 60 * 1000;

function utcDateValue(date, hour = 0, minute = 0) {
    const [year, month, day] = date.split('-').map(Number);
    return Date.UTC(year, month - 1, day, hour, minute);
}

function makeChartData(readings) {
    return readings.map((reading) => {
        const slot = SLOTS.find((item) => item.id === reading.slot);
        const [hour, minute] = (slot?.defaultTime ?? '12:00').split(':').map(Number);
        return {
            timestamp: utcDateValue(reading.date, hour, minute),
            value: reading.value,
            slot: getSlotLabel(reading.slot),
        };
    });
}

function makeDailyAverageData(readings) {
  const daily = new Map();
  for (const reading of readings) {
    const entry = daily.get(reading.date) ?? { total: 0, count: 0 };
    entry.total += reading.value;
    entry.count += 1;
    daily.set(reading.date, entry);
  }
  return [...daily.entries()].map(([date, entry]) => ({
    timestamp: utcDateValue(date, 12),
    value: Math.round((entry.total / entry.count) * 10) / 10,
    count: entry.count,
  }));
}

function makeDateTicks(from, to) {
    const first = utcDateValue(from);
    const last = utcDateValue(to);
    const ticks = [];
    for (let tick = first; tick <= last; tick += 5 * DAY_MS) ticks.push(tick);
    if (ticks.at(-1) !== last) ticks.push(last);
    return ticks;
}

function formatTick(timestamp) {
  if (!Number.isFinite(Number(timestamp))) return '';
    return new Intl.DateTimeFormat(undefined, {
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC',
    }).format(timestamp);
}

export default function MonthlyReadingsChart({ report, title }) {
  const isMobile = useIsMobile();
  const data = isMobile ? makeDailyAverageData(report.readings) : makeChartData(report.readings);
    const ticks = makeDateTicks(report.from, report.to);
  const chartConfig = {
    value: {
      label: isMobile ? `Daily average (${GLUCOSE_UNIT})` : `Glucose (${GLUCOSE_UNIT})`,
      color: 'var(--color-primary)',
    },
  };

    return (<section className="min-w-0 overflow-hidden rounded-xl border border-border bg-card" aria-label={title}>
      <div className="border-b border-border bg-muted px-4 py-3">
        <h3 className="text-sm font-semibold text-foreground">Glucose trend</h3>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {isMobile ? `Daily average across this period (${GLUCOSE_UNIT})` : `Individual readings across this period (${GLUCOSE_UNIT})`}
        </p>
      </div>
      <div className="h-64 min-w-0 p-3 sm:h-72 sm:p-5">
        <ChartContainer config={chartConfig} className="h-full w-full aspect-auto">
          <LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3"/>
            <XAxis
              dataKey="timestamp"
              type="number"
              scale="time"
              domain={[utcDateValue(report.from), utcDateValue(report.to) + DAY_MS - 1]}
              ticks={ticks}
              tickFormatter={formatTick}
              tickLine={false}
              axisLine={false}
              minTickGap={8}
              tick={{ fontSize: 11 }}
            />
            <YAxis
              width={42}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11 }}
              domain={[(minimum) => Math.max(0, minimum - 20), (maximum) => maximum + 20]}
            />
            <ChartTooltip
              content={<ChartTooltipContent
                labelFormatter={(_label, payload) => formatTick(payload?.[0]?.payload?.timestamp)}
                formatter={(value, _name, item) => (
                    <span>
                      {value} {GLUCOSE_UNIT}
                      {isMobile ? ` · ${item.payload.count} readings` : ` · ${item.payload.slot}`}
                    </span>
                )}
              />}
            />
            <Line
              type="monotone"
              dataKey="value"
              name="Glucose"
              stroke="var(--color-value)"
              strokeWidth={2}
              dot={{ r: 2, fill: 'var(--color-value)', strokeWidth: 0 }}
              activeDot={{ r: 5, strokeWidth: 2 }}
              isAnimationActive={false}
            />
          </LineChart>
        </ChartContainer>
      </div>
    </section>);
}
