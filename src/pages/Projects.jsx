import React, { useContext, useState } from 'react'
import { projects, tasks } from '../assets/assets.js'
import { Box, Tabs, ListRow, Avatar, EmptyState, Button, Badge, ProgressBar } from '../components/Ui.jsx'
import { StoreContext } from '../context/StoreContext.jsx';

const PROJECT_STATUS = {
    on_track: { label: "On track", tone: "green", bar: "bg-green-500" },
    overdue: { label: "Overdue", tone: "red", bar: "bg-red-500" },
    planning: { label: "Planning", tone: "slate", bar: "bg-slate-400" },
};

const Projects = () => {
    const { clientName, fmtDate } = useContext(StoreContext)
    const [filter, setFilter] = useState("all");
    const count = (s) => projects.filter((p) => p.status === s).length;
    const openTasks = tasks
        .filter((t) => t.status === "open" && t.area === "projects")

    const tabs = [
        { id: "all", label: `All (${projects.length})` },
        ...Object.keys(PROJECT_STATUS).map((s) => ({ id: s, label: `${PROJECT_STATUS[s].label} (${count(s)})` })),
    ];
    const shown = projects
        .filter((p) => filter === "all" || p.status === filter)
    const open = (id) => tasks.filter((t) => t.projectId === id && t.status === "open").length;

    return (
        <div className='flex flex-col gap-4'>
            <p className="mt-1 text-slate-400">{projects.length} projects · {openTasks.length} open tasks</p>

            <div className='grid gap-4 xl:grid-cols-[1fr_380px]'>
                <Box title="Projects">
                    <Tabs tabs={tabs} value={filter} onChange={setFilter} />
                    <div className="mt-3">
                        <div className='grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.5fr)_minmax(0,1.2fr)_120px_140px] lg:items-center lg:gap-4 border-b border-slate-300 pb-2'>
                            <p>Projects</p>
                            <p>Client</p>
                            <p>Progress</p>
                            <p>Status</p>
                            <p>Due</p>
                        </div>
                        {shown.length === 0 ? (
                            <EmptyState title="No projects here" text="Nothing matches this filter."
                                action={<Button variant="outline" onClick={() => setFilter("all")}>Clear filter</Button>} />
                        ) : shown.map((p) => (
                            <ListRow
                                key={p.id}
                                className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.5fr)_minmax(0,1.2fr)_120px_140px] lg:items-center lg:gap-4"
                            >
                                <div className="min-w-0">
                                    <p className="truncate font-semibold text-(--foreground)">
                                        {p.name}
                                    </p>
                                    <p>
                                        {open(p.id)} open tasks
                                    </p>
                                </div>

                                <div className="flex min-w-0 items-center gap-2 text-sm text-(--foreground)">
                                    <Avatar name={clientName(p.clientId)} />
                                    <span className="truncate">
                                        {clientName(p.clientId)}
                                    </span>
                                </div>

                                <div className="min-w-0 flex gap-2 items-center">
                                    <ProgressBar
                                        value={p.progress}
                                        bar={PROJECT_STATUS[p.status].bar}
                                    />
                                    <p className="mb-1 text-xs text-slate-400">
                                        {p.progress}%
                                    </p>
                                </div>

                                <div>
                                    <Badge tone={PROJECT_STATUS[p.status].tone}>
                                        {PROJECT_STATUS[p.status].label}
                                    </Badge>
                                </div>

                                <div className="text-sm">
                                    <p className="text-xs text-slate-400">
                                        {fmtDate(p.dueDate)}
                                    </p>
                                </div>
                            </ListRow>
                        ))}
                    </div>
                </Box>
            </div>
        </div>
    )
}

export default Projects