import React, { useContext, useState } from 'react'
import { invoices, meta } from '../assets/assets.js'
import { Box, Tabs, ListRow, Avatar, EmptyState, Button, Badge } from '../components/Ui.jsx'
import { StoreContext } from '../context/StoreContext.jsx';

// "unpaid" means the ball is with the client, so its badge says "Waiting on client".
const FINANCE_STATUS = {
    unpaid: { label: "Waiting on client", tab: "Unpaid", tone: "amber" },
    overdue: { label: "Overdue", tab: "Overdue", tone: "red" },
    paid: { label: "Paid", tab: "Paid", tone: "green" },
};

const inr = (v) => (v >= 100000 ? `₹${(v / 100000).toFixed(1)}L` : `₹${v.toLocaleString("en-IN")}`);
const stateOf = (i) => (i.status === "paid" ? "paid" : i.dueDate < meta.today ? "overdue" : "unpaid");

const GRID = "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_minmax(0,1fr)_120px_150px_140px]";

const Finance = () => {
    const { clientName, fmtDate } = useContext(StoreContext)
    const [filter, setFilter] = useState("all");

    const rows = invoices.map((i) => ({ ...i, state: stateOf(i) }));
    const count = (s) => rows.filter((r) => r.state === s).length;
    const total = (s) => inr(rows.filter((r) => r.state === s).reduce((t, r) => t + r.amount, 0));

    const tabs = [
        { id: "all", label: `All (${rows.length})` },
        ...Object.keys(FINANCE_STATUS).map((s) => ({ id: s, label: `${FINANCE_STATUS[s].tab} (${count(s)})` })),
    ];
    const shown = rows
        .filter((r) => filter === "all" || r.state === filter)
        .sort((a, b) => [a.state] - [b.state]);

    return (
        <div className='flex flex-col gap-4'>
            <p className="mt-1 text-slate-400">{rows.length} invoices · {count("overdue")} overdue</p>

            <div className='grid gap-4 xl:grid-cols-[1fr_380px]'>
                {/* Totals come first on a phone, and sit on the right on a wide screen */}
                <div className="order-first xl:order-last">
                    <Box title="Summary">
                        <div className="flex items-center justify-between py-2">
                            <span className="text-sm text-slate-400">Received</span>
                            <span className="font-semibold text-green-600">{total("paid")}</span>
                        </div>
                        <div className="flex items-center justify-between py-2">
                            <span className="text-sm text-slate-400">Pending (waiting on client)</span>
                            <span className="font-semibold text-amber-600">{total("unpaid")}</span>
                        </div>
                        <div className="flex items-center justify-between py-2">
                            <span className="text-sm text-slate-400">Overdue</span>
                            <span className="font-semibold text-red-600">{total("overdue")}</span>
                        </div>
                    </Box>
                </div>

                <Box title="Invoices">
                    <Tabs tabs={tabs} value={filter} onChange={setFilter} />
                    <div className="mt-3">
                        <div className={`hidden gap-4 border-b border-slate-300 pb-2 text-sm font-medium text-slate-500 lg:grid ${GRID} lg:items-center`}>
                            <p>Invoice</p>
                            <p>Client</p>
                            <p>Amount</p>
                            <p>Due</p>
                            <p>Status</p>
                            <p></p>
                        </div>

                        {rows.length === 0 ? (
                            <EmptyState title="No invoices yet" text="Create an invoice to get paid." />
                        ) : shown.length === 0 ? (
                            <EmptyState title="No invoices here" text="Nothing matches this filter."
                                action={<Button variant="outline" onClick={() => setFilter("all")}>Clear filter</Button>} />
                        ) : shown.map((r) => (
                            <ListRow
                                key={r.id}
                                className={`grid grid-cols-1 gap-3 lg:items-center lg:gap-4 ${GRID}`}
                            >
                                <p className="truncate font-semibold text-(--foreground)">{r.number}</p>

                                <div className="flex min-w-0 items-center gap-2 text-sm text-(--foreground)">
                                    <Avatar name={clientName(r.clientId)} />
                                    <span className="truncate">{clientName(r.clientId)}</span>
                                </div>

                                <p className="text-sm text-(--foreground)">{inr(r.amount)}</p>

                                <p className={`text-sm ${r.state === "overdue" ? "font-medium text-red-600" : "text-slate-400"}`}>
                                    {fmtDate(r.dueDate)}
                                </p>

                                <div>
                                    <Badge tone={FINANCE_STATUS[r.state].tone}>{FINANCE_STATUS[r.state].label}</Badge>
                                </div>

                                <div>
                                    {r.state !== "paid" && <Button variant="outline" className="w-full lg:w-auto">Send reminder</Button>}
                                </div>
                            </ListRow>
                        ))}
                    </div>
                </Box>
            </div>
        </div>
    )
}

export default Finance