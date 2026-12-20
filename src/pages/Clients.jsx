import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { clients, tasks, invoices } from '../assets/assets.js'
import { Box, Tabs, ListRow, Avatar } from '../components/Ui.jsx'

// Plan labels for the filter tabs
const CLIENT_STATUS = {
    Retainer: { label: "Retainers" },
    Project: { label: "Project" },
    Prospect: { label: "Prospect" },
};

const GRID = "lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1.2fr)_minmax(0,1.2fr)]";

const Clients = () => {
    const [filter, setFilter] = useState("all");
    const count = (s) => clients.filter((p) => p.plan === s).length;

    const tabs = [
        { id: "all", label: `All (${clients.length})` },
        ...Object.keys(CLIENT_STATUS).map((s) => ({ id: s, label: `${CLIENT_STATUS[s].label} (${count(s)})` })),
    ];
    const shown = clients.filter((p) => filter === "all" || p.plan === filter);

    const wait = (id) => {
        const open = tasks.filter((t) => t.clientId === id && t.status === "open");
        return {
            client: open.filter((t) => t.owner === "client").length + invoices.filter((i) => i.clientId === id && i.status === "unpaid").length,
            us: open.filter((t) => t.owner === "us").length,
        };
    };

    return (
        <div className='flex flex-col gap-4'>
            <p className="mt-1 text-slate-500">{clients.length} active clients</p>

            <Box title="Clients">
                <Tabs tabs={tabs} value={filter} onChange={setFilter} />
                <div className="mt-3">
                    <div className={`hidden items-center gap-4 border-b border-slate-300 pb-3 text-sm font-medium text-slate-500 lg:grid ${GRID}`}>
                        <p>Client</p>
                        <p>Plan</p>
                        <p>Contact</p>
                        <p>Waiting on client</p>
                        <p>Waiting on us</p>
                    </div>

                    {shown.map((p) => {
                        const w = wait(p.id);
                        return (
                            <ListRow key={p.id} className={`grid grid-cols-1 gap-3 lg:items-center lg:gap-4 ${GRID}`}>
                                <Link to={`/clients/${p.id}`} className="flex min-w-0 items-center gap-2 hover:underline">
                                    <Avatar name={p.name} />
                                    <p className="truncate font-semibold text-(--foreground)">{p.name}</p>
                                </Link>

                                <p className="truncate text-sm text-(--foreground)">{p.plan}</p>

                                <div className="min-w-0">
                                    <p className="truncate font-semibold text-(--foreground)">{p.contact}</p>
                                    <p className="truncate text-sm text-slate-500">{p.contactRole}</p>
                                </div>

                                <div className="grid grid-cols-2 gap-3 lg:contents">
                                    <div className="flex items-baseline gap-2 text-amber-700">
                                        <span className="text-lg font-semibold lg:text-base">{w.client}</span>
                                        <span className="text-sm text-slate-500 lg:hidden">Waiting on client</span>
                                    </div>
                                    <div className="flex items-baseline gap-2 text-indigo-700">
                                        <span className="text-lg font-semibold lg:text-base">{w.us}</span>
                                        <span className="text-sm text-slate-500 lg:hidden">Waiting on us</span>
                                    </div>
                                </div>
                            </ListRow>
                        );
                    })}
                </div>
            </Box>
        </div>
    )
}

export default Clients