import React, { useState, useEffect, useCallback } from 'react';
import { challengeService } from '../services';
import './ChallengeHeatmap.css';

// ─── Types ───────────────────────────────────────────────────────────────────

interface HeatmapDay {
    date: string;
    completions: number;
    energy_logged: number;
}

type DayStatus = 'completed' | 'logged' | 'none';
type RangeOption = 30 | 90 | 365;

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getStatus(day: HeatmapDay): DayStatus {
    if (day.completions > 0) return 'completed';
    if (day.energy_logged) return 'logged';
    return 'none';
}

function fmtDate(dateStr: string): string {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

/**
 * Group flat day array into week columns (Sun→Sat).
 * Leading empty slots are added so the first day aligns to the correct weekday.
 */
function groupIntoWeeks(days: HeatmapDay[]): (HeatmapDay | null)[][] {
    if (!days.length) return [];
    const firstDate = new Date(days[0].date + 'T00:00:00');
    const leadingEmpties = firstDate.getDay(); // 0 = Sun
    const slots: (HeatmapDay | null)[] = [
        ...Array(leadingEmpties).fill(null),
        ...days,
    ];
    const weeks: (HeatmapDay | null)[][] = [];
    for (let i = 0; i < slots.length; i += 7) {
        const week = slots.slice(i, i + 7);
        while (week.length < 7) week.push(null);
        weeks.push(week);
    }
    return weeks;
}

// Cell sizing is now handled by CSS variables --cell-size and --cell-gap
// in the stylesheet. We use calc() in inline styles to stay in sync.

/**
 * Build a list of { label, weekIndex } for months that start within the
 * given week array.  Only one entry per calendar month, placed at the week
 * whose Sun–Sat window contains the 1st of that month.
 * A minimum gap of 3 weeks between labels prevents overlapping text.
 */
function buildMonthMarkers(
    weeks: (HeatmapDay | null)[][]
): { label: string; weekIndex: number }[] {
    const markers: { label: string; weekIndex: number }[] = [];
    const seenMonths = new Set<string>();
    let lastLabelWeek = -4; // allow label on week 0

    weeks.forEach((week, wi) => {
        const first = week.find(d => d !== null);
        if (!first) return;

        const d = new Date(first.date + 'T00:00:00');
        // Show the month label if the first real day falls in the first 7
        // days of the month and we haven't shown this month yet.
        if (d.getDate() <= 7) {
            const key = `${d.getFullYear()}-${d.getMonth()}`;
            if (!seenMonths.has(key) && wi - lastLabelWeek >= 3) {
                seenMonths.add(key);
                lastLabelWeek = wi;
                markers.push({
                    label: d.toLocaleDateString('en-US', { month: 'short' }),
                    weekIndex: wi,
                });
            }
        }
    });

    return markers;
}

// ─── Component ───────────────────────────────────────────────────────────────

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const ChallengeHeatmap: React.FC = () => {
    const [range, setRange] = useState<RangeOption>(90);
    const [weeks, setWeeks] = useState<(HeatmapDay | null)[][]>([]);
    const [loading, setLoading] = useState(true);
    const [tooltip, setTooltip] = useState<{ text: string; x: number; y: number } | null>(null);
    const [stats, setStats] = useState({ completed: 0, logged: 0, none: 0 });

    const fetchHeatmap = useCallback(async () => {
        setLoading(true);
        try {
            const result = await challengeService.getHeatmap(range);
            const data: HeatmapDay[] = result.data ?? [];
            setWeeks(groupIntoWeeks(data));
            let completed = 0, logged = 0, none = 0;
            data.forEach(d => {
                const s = getStatus(d);
                if (s === 'completed') completed++;
                else if (s === 'logged') logged++;
                else none++;
            });
            setStats({ completed, logged, none });
        } catch (err) {
            console.error('Heatmap fetch failed:', err);
        } finally {
            setLoading(false);
        }
    }, [range]);

    useEffect(() => { fetchHeatmap(); }, [fetchHeatmap]);

    const handleMouseEnter = (e: React.MouseEvent, day: HeatmapDay) => {
        const status = getStatus(day);
        const label =
            status === 'completed'
                ? `${day.completions} challenge${day.completions > 1 ? 's' : ''} completed`
                : status === 'logged'
                    ? 'Energy logged — no challenge completed'
                    : 'No activity';
        setTooltip({ text: `${fmtDate(day.date)} — ${label}`, x: e.clientX, y: e.clientY });
    };

    const handleMouseLeave = () => setTooltip(null);

    return (
        <div className="heatmap-card">

            {/* ── Header ──────────────────────────────────────── */}
            <div className="heatmap-header">
                <div>
                    <h3 className="heatmap-title">Challenge Activity</h3>
                    <p className="heatmap-subtitle">Daily engagement over the selected period</p>
                </div>
                <div className="heatmap-range-tabs" role="group" aria-label="Time range">
                    {([30, 90, 365] as RangeOption[]).map(r => (
                        <button
                            key={r}
                            className={`heatmap-tab${range === r ? ' active' : ''}`}
                            onClick={() => setRange(r)}
                            aria-pressed={range === r}
                        >
                            {r === 365 ? '1 year' : `${r} days`}
                        </button>
                    ))}
                </div>
            </div>

            {/* ── Summary pills ───────────────────────────────── */}
            <div className="heatmap-summary">
                <span className="heatmap-stat">
                    <span className="heatmap-dot dot-completed" aria-hidden="true" />
                    {stats.completed} completed
                </span>
                <span className="heatmap-stat">
                    <span className="heatmap-dot dot-logged" aria-hidden="true" />
                    {stats.logged} logged only
                </span>
                <span className="heatmap-stat">
                    <span className="heatmap-dot dot-none" aria-hidden="true" />
                    {stats.none} inactive
                </span>
            </div>

            {/* ── Grid ────────────────────────────────────────── */}
            {loading ? (
                <div className="heatmap-loading" aria-live="polite">Loading activity data…</div>
            ) : (
                <div
                    className="heatmap-scroll-wrapper"
                    role="img"
                    aria-label="Challenge activity heatmap"
                >
                    <div className="heatmap-body">

                        {/* Absolutely-positioned month markers above the grid */}
                        <div className="heatmap-month-offset-row">
                            <div className="heatmap-day-labels-spacer" aria-hidden="true" />
                            <div className="heatmap-month-markers" aria-hidden="true">
                                {buildMonthMarkers(weeks).map(({ label, weekIndex }) => (
                                    <span
                                        key={label + weekIndex}
                                        className="heatmap-month-marker"
                                        style={{ left: `calc(${weekIndex} * (var(--cell-size) + var(--cell-gap)))` }}
                                    >
                                        {label}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Grid rows */}
                        <div className="heatmap-grid-row">

                            {/* Day-of-week labels */}
                            <div className="heatmap-day-labels" aria-hidden="true">
                                {DAY_LABELS.map(d => (
                                    <span key={d} className="heatmap-day-label">{d}</span>
                                ))}
                            </div>

                            {/* Week columns */}
                            <div className="heatmap-grid">
                                {weeks.map((week, wi) => (
                                    <div key={wi} className="heatmap-week">
                                        {week.map((day, di) =>
                                            day ? (
                                                <div
                                                    key={di}
                                                    className={`heatmap-cell status-${getStatus(day)}`}
                                                    onMouseEnter={e => handleMouseEnter(e, day)}
                                                    onMouseLeave={handleMouseLeave}
                                                    aria-label={`${fmtDate(day.date)}: ${getStatus(day)}`}
                                                    tabIndex={0}
                                                />
                                            ) : (
                                                <div key={di} className="heatmap-cell heatmap-cell-empty" aria-hidden="true" />
                                            )
                                        )}
                                    </div>
                                ))}
                            </div>

                        </div>
                    </div>
                </div>
            )}

            {/* ── Legend ──────────────────────────────────────── */}
            <div className="heatmap-legend" aria-label="Heatmap legend">
                <span className="heatmap-legend-label">Less</span>
                <span className="heatmap-cell status-none heatmap-legend-cell" aria-hidden="true" />
                <span className="heatmap-cell status-logged heatmap-legend-cell" aria-hidden="true" />
                <span className="heatmap-cell status-completed heatmap-legend-cell" aria-hidden="true" />
                <span className="heatmap-legend-label">More</span>
                <span className="heatmap-legend-sep" />
                <span className="heatmap-cell status-none heatmap-legend-cell" aria-hidden="true" />
                <span className="heatmap-legend-item-label">No activity</span>
                <span className="heatmap-cell status-logged heatmap-legend-cell" aria-hidden="true" />
                <span className="heatmap-legend-item-label">Energy logged</span>
                <span className="heatmap-cell status-completed heatmap-legend-cell" aria-hidden="true" />
                <span className="heatmap-legend-item-label">Challenge completed</span>
            </div>

            {/* ── Tooltip ─────────────────────────────────────── */}
            {tooltip && (
                <div
                    className="heatmap-tooltip"
                    style={{ top: tooltip.y - 42, left: tooltip.x + 14 }}
                    aria-hidden="true"
                >
                    {tooltip.text}
                </div>
            )}
        </div>
    );
};

export default ChallengeHeatmap;
