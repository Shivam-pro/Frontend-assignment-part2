import React, { useContext, useState } from 'react'
import { deals, meta } from '../assets/assets.js'
import { Box, Tabs, ListRow, Avatar, EmptyState, Button, Badge } from '../components/Ui.jsx'
import { StoreContext } from '../context/StoreContext.jsx';

const SALES_STATUS = {
    stalled: { label: "Stalled", tone: "slate" },
    active: { label: "Active", tone: "indigo" },
    won: { label: "Won", tone: "green" },
};

const inr = (v) => (v >= 100000 ? `₹${(v / 100000).toFixed(1)}L` : `₹${v.toLocaleString("en-IN")}`);
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const gap = (s) => Math.round((new Date(meta.today) - new Date(s)) / 86400000);
const ago = (s) => (gap(s) === 0 ? "Today" : gap(s) === 1 ? "Yesterday" : `${gap(s)} days ago`);
// Same rule as Home: an open deal with no activity for 14+ days is stalled.
const stateOf = (d) => (d.stage === "won" ? "won" : gap(d.lastActivity) >= 14 ? "stalled" : "active");

const GRID = "lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1.2fr)_minmax(0,0.9fr)_110px_120px_100px_110px]";

const Sales = () => {
    const { clientName } = useContext(StoreContext)
    const [filter, setFilter] = useState("all");

    const rows = deals.map((d) => ({ ...d, state: stateOf(d) }));
    const count = (s) => rows.filter((r) => r.state === s).length;
    const sum = (list) => inr(list.reduce((t, r) => t + r.value, 0));

    const tabs = [
        { id: "all", label: `All (${rows.length})` },
        ...Object.keys(SALES_STATUS).map((s) => ({ id: s, label: `${SALES_STATUS[s].label} (${count(s)})` })),
    ];
    const shown = rows
        .filter((r) => filter === "all" || r.state === filter)
        .sort((a, b) => [a.state] - [b.state]);

    return (
        <div className='flex flex-col gap-4'>
            <p className="mt-1 text-slate-400">{rows.length} deals · {count("stalled")} stalled</p>

            <div className='grid gap-4 xl:grid-cols-[1fr_380px]'>
                <div className="order-first xl:order-last">
                    <Box title="Pipeline">
                        <div className="flex items-center justify-between py-2">
                            <span className="text-sm text-slate-400">Open pipeline</span>
                            <span className="font-semibold text-(--foreground)">{sum(rows.filter((r) => r.state !== "won"))}</span>
                        </div>
                        <div className="flex items-center justify-between py-2">
                            <span className="text-sm text-slate-400">Stalled ({count("stalled")})</span>
                            <span className="font-semibold text-slate-500">{sum(rows.filter((r) => r.state === "stalled"))}</span>
                        </div>
                        <div className="flex items-center justify-between py-2">
                            <span className="text-sm text-slate-400">Won</span>
                            <span className="font-semibold text-green-600">{sum(rows.filter((r) => r.state === "won"))}</span>
                        </div>
                    </Box>
                </div>

                <Box title="Deals">
                    <Tabs tabs={tabs} value={filter} onChange={setFilter} />
                    <div className="mt-3">
                        <div className={`hidden gap-4 border-b border-slate-300 pb-2 text-sm font-medium text-slate-500 lg:grid ${GRID} lg:items-center`}>
                            <p>Deal</p>
                            <p>Client</p>
                            <p>Value</p>
                            <p>Stage</p>
                            <p>Last activity</p>
                            <p>Status</p>
                            <p></p>
                        </div>

                        {rows.length === 0 ? (
                            <EmptyState title="No deals yet" text="Add a deal to build your pipeline." />
                        ) : shown.length === 0 ? (
                            <EmptyState title="No deals here" text="Nothing matches this filter."
                                action={<Button variant="outline" onClick={() => setFilter("all")}>Clear filter</Button>} />
                        ) : shown.map((r) => (
                            <ListRow
                                key={r.id}
                                className={`grid grid-cols-1 gap-3 lg:items-center lg:gap-4 ${GRID}`}
                            >
                                <p className="truncate font-semibold text-(--foreground)">{r.name}</p>

                                <div className="flex min-w-0 items-center gap-2 text-sm text-(--foreground)">
                                    <Avatar name={clientName(r.clientId)} />
                                    <span className="truncate">{clientName(r.clientId)}</span>
                                </div>

                                <p className="text-sm text-(--foreground)">{inr(r.value)}</p>

                                <p className="text-sm text-(--foreground)">{cap(r.stage)}</p>

                                <p className={`text-sm ${r.state === "stalled" ? "font-medium text-slate-500" : "text-slate-400"}`}>
                                    {ago(r.lastActivity)}
                                </p>

                                <div>
                                    <Badge tone={SALES_STATUS[r.state].tone}>{SALES_STATUS[r.state].label}</Badge>
                                </div>

                                <div>
                                    {r.state === "stalled" && <Button variant="outline" className="w-full lg:w-auto">Follow up</Button>}
                                </div>
                            </ListRow>
                        ))}
                    </div>
                </Box>
            </div>
        </div>
    )
}

export default Sales