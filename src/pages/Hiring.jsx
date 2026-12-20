import React, { useContext, useState } from 'react'
import { candidates, roleOpenings, meta } from '../assets/assets.js'
import { Box, Tabs, ListRow, Avatar, EmptyState, Button, Badge } from '../components/Ui.jsx'
import { StoreContext } from '../context/StoreContext.jsx';

// Keyed by candidate.awaiting: whose turn is it?
const HIRING_STATUS = {
    us: { label: "Waiting on us", tone: "indigo", action: "Reply" },
    client: { label: "Waiting on client", tone: "amber", action: "Nudge" },
};

const cap = (s) => s[0].toUpperCase() + s.slice(1);
const ago = (s) => {
    const n = Math.round((new Date(meta.today) - new Date(s)) / 86400000);
    return n === 0 ? "Today" : n === 1 ? "Yesterday" : `${n} days ago`;
};

const GRID = "lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1.2fr)_110px_150px_120px_100px]";

const Hiring = () => {
    const { clientName } = useContext(StoreContext)
    const [filter, setFilter] = useState("all");

    const rows = candidates.map((c) => ({ ...c, role: roleOpenings.find((r) => r.id === c.roleId) }));
    const count = (s) => rows.filter((r) => r.awaiting === s).length;
    const forClient = (r) => (r.clientId ? clientName(r.clientId) : "Internal");

    const tabs = [
        { id: "all", label: `All (${rows.length})` },
        ...Object.keys(HIRING_STATUS).map((s) => ({ id: s, label: `${HIRING_STATUS[s].label} (${count(s)})` })),
    ];
    // Our turn first, then the longest silence first.
    const shown = rows
        .filter((r) => filter === "all" || r.awaiting === filter)
        .sort((a, b) => (a.awaiting === b.awaiting));

    return (
        <div className='flex flex-col gap-4'>
            <p className="mt-1 text-slate-400">{roleOpenings.length} open roles · {rows.length} candidates · {count("us")} waiting on us</p>

            <div className='grid gap-4 xl:grid-cols-[1fr_380px]'>
                <Box title="Candidates">
                    <Tabs tabs={tabs} value={filter} onChange={setFilter} />
                    <div className="mt-3">
                        <div className={`hidden gap-4 border-b border-slate-300 pb-2 text-sm font-medium text-slate-500 lg:grid ${GRID} lg:items-center`}>
                            <p>Candidate</p>
                            <p>Hiring for</p>
                            <p>Stage</p>
                            <p>Status</p>
                            <p>Last contact</p>
                            <p></p>
                        </div>

                        {rows.length === 0 ? (
                            <EmptyState title="No candidates yet" text="Add a candidate to start hiring." />
                        ) : shown.length === 0 ? (
                            <EmptyState title="No candidates here" text="Nothing matches this filter."
                                action={<Button variant="outline" onClick={() => setFilter("all")}>Clear filter</Button>} />
                        ) : shown.map((r) => (
                            <ListRow
                                key={r.id}
                                className={`grid grid-cols-1 gap-3 lg:items-center lg:gap-4 ${GRID}`}
                            >
                                <div className="flex min-w-0 items-center gap-2">
                                    <Avatar name={r.name} />
                                    <div className="min-w-0">
                                        <p className="truncate font-semibold text-(--foreground)">{r.name}</p>
                                        <p className="truncate text-sm text-slate-400">{r.role.title}</p>
                                    </div>
                                </div>

                                <p className="truncate text-sm text-(--foreground)">{forClient(r.role)}</p>

                                <p className="text-sm text-(--foreground)">{cap(r.stage)}</p>

                                <div>
                                    <Badge tone={HIRING_STATUS[r.awaiting].tone}>{HIRING_STATUS[r.awaiting].label}</Badge>
                                </div>

                                <p className="text-sm text-slate-400">{ago(r.lastContact)}</p>

                                <div>
                                    <Button
                                        variant={r.awaiting === "us" ? "primary" : "outline"}
                                        className="w-full lg:w-auto"
                                    >
                                        {HIRING_STATUS[r.awaiting].action}
                                    </Button>
                                </div>
                            </ListRow>
                        ))}
                    </div>
                </Box>

                <Box title="Open roles">
                    {roleOpenings.length === 0 ? (
                        <EmptyState title="No open roles" text="Open a role to start hiring." />
                    ) : roleOpenings.map((r) => (
                        <ListRow key={r.id} className="flex items-center justify-between gap-3">
                            <div className="min-w-0">
                                <p className="truncate font-semibold text-(--foreground)">{r.title}</p>
                                <p className="truncate text-sm text-slate-400">
                                    {forClient(r)} · {cap(r.stage)}
                                </p>
                            </div>
                            <span className="shrink-0 text-sm text-(--foreground)">
                                {candidates.filter((c) => c.roleId === r.id).length} candidates
                            </span>
                        </ListRow>
                    ))}
                </Box>
            </div>
        </div>
    )
}

export default Hiring