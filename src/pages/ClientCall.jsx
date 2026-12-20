import { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Video } from "lucide-react";
import { clients, projects, invoices, deals, roleOpenings, candidates, calls, meta } from "../assets/assets.js";
import { STATUSES, Button, AreaTag, Box, ListRow, Avatar, EmptyState } from "../components/Ui.jsx";
import { StoreContext } from "../context/StoreContext.jsx";

// One group of items: "Waiting on client" or "Waiting on us".
function Group({ title, tone, items, empty }) {
    const s = STATUSES[tone];
    return (
        <Box
            className={`border-t-4 ${tone === "waiting_client" ? "border-t-amber-500!" : "border-t-indigo-600!"}`}
            title={
                <span className="flex flex-wrap items-center gap-2">
                    {title}
                    <span className={`rounded-full px-2 py-0.5 text-sm ${s.tag}`}>{items.length}</span>
                </span>
            }
        >
            {items.length === 0 ? (
                <p className="py-4 text-sm text-slate-500">{empty}</p>
            ) : (
                items.map((i) => (
                    <ListRow key={i.id} className="flex items-start justify-between gap-3">
                        <div className="min-w-0 space-y-1">
                            <AreaTag area={i.area} />
                            <div className="font-semibold wrap-break-word text-(--foreground)">{i.title}</div>
                            <div className={`text-sm ${i.overdue ? "font-medium text-red-600" : "text-slate-500"}`}>{i.reason}</div>
                        </div>
                    </ListRow>
                ))
            )}
        </Box>
    );
}

export default function ClientCall() {
    const location = useLocation()
    const navigate = useNavigate();
    const {clientIdprop} = location.state || {}
    console.log(clientIdprop)
    const clientId = clientIdprop;
    const { getClientItems, getLastClientMessage, inr } = useContext(StoreContext);

    const client = clients.find((c) => c.id === clientId);
    if (!client)
        return (
            <Box>
                <EmptyState
                    title="Client not found"
                    text="This client does not exist."
                    action={<Button onClick={() => navigate("/")}>Back to clients</Button>}
                />
            </Box>
        );

    const message = getLastClientMessage(clientId);
    const { client: waitingClient, us: waitingUs } = getClientItems(clientId);

    const now = new Date(`${meta.today}T${meta.now}:00`);
    const call = calls
        .filter((c) => c.clientId === clientId && new Date(c.startsAt) >= now)
        .sort((a, b) => a.startsAt.localeCompare(b.startsAt))[0];

    const cProjects = projects.filter((p) => p.clientId === clientId);
    const cInvoices = invoices.filter((i) => i.clientId === clientId);
    const sum = (f) => inr(cInvoices.filter(f).reduce((t, i) => t + i.amount, 0));
    const cDeals = deals.filter((d) => d.clientId === clientId && d.stage !== "won");
    const cRoles = roleOpenings.filter((r) => r.clientId === clientId);

    return (
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
            <Link to="/" className="inline-flex w-fit items-center gap-1 text-sm font-medium text-indigo-700 hover:underline">
                <ArrowLeft size={14} /> Back to clients
            </Link>

            {/* 1. Header: stacks on phones, row from sm up. Kept short so the message stays above the fold */}
            <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-3">
                    <Avatar name={client.name} />
                    <div className="min-w-0">
                        <h1 className="truncate text-2xl font-bold text-(--foreground) sm:text-3xl">{client.name}</h1>
                        <p className="text-sm text-slate-500">
                            {client.plan} · {client.contact}, {client.contactRole}
                        </p>
                    </div>
                </div>
                {call && (
                    <Button className="flex w-full items-center justify-center gap-1.5 sm:w-auto">
                        <Video size={16} /> Join call
                    </Button>
                )}
            </header>

            {/* 2. Last thing the client said: always first, never below the fold */}
            <Box className="border-indigo-600!">
                <h2 className="text-sm font-semibold text-indigo-700">Last thing {client.name} said</h2>
                {message ? (
                    <>
                        <blockquote className="mt-2 text-lg font-medium leading-snug wrap-break-word text-(--foreground) sm:text-xl">
                            “{message.text}”
                        </blockquote>
                        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex min-w-0 items-center gap-2 text-sm text-slate-500">
                                <Avatar name={message.from} />
                                <span className="min-w-0">
                                    <b className="text-(--foreground)">{message.from}</b> · {message.channel}
                                </span>
                            </div>
                            <Button variant="outline" onClick={() => onReply(message)} className="w-full sm:w-auto">
                                Reply
                            </Button>
                        </div>
                    </>
                ) : (
                    <p className="mt-2 text-sm text-slate-500">No messages from {client.name} yet.</p>
                )}
            </Box>

            {/* 3. Whose turn is it: one column on phones, two from md */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Group title="Waiting on client" tone="waiting_client" items={waitingClient} empty="Nothing is waiting on the client." />
                <Group title="Waiting on us" tone="waiting_us" items={waitingUs} empty="Nothing is waiting on us." />
            </div>

            {/* 4. Short summary from each app */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Box title="Projects">
                    {cProjects.length === 0 ? (
                        <p className="text-sm text-slate-500">No projects.</p>
                    ) : (
                        cProjects.map((p) => (
                            <ListRow key={p.id} className="flex items-center justify-between gap-3">
                                <div className="min-w-0">
                                    <div className="truncate font-semibold text-(--foreground)">{p.name}</div>
                                    <div className="text-sm text-slate-500">{p.progress}% done</div>
                                </div>
                            </ListRow>
                        ))
                    )}
                </Box>

                <Box title="Finance">
                    {cInvoices.length === 0 ? (
                        <p className="text-sm text-slate-500">No invoices.</p>
                    ) : (
                        <>
                            <div className="flex items-center justify-between gap-3 py-1.5 text-sm">
                                <span className="min-w-0 truncate text-slate-500">Paid</span>
                                <span className="shrink-0 font-medium text-(--foreground)">{sum((i) => i.status === "paid")}</span>
                            </div>
                            <div className="flex items-center justify-between gap-3 py-1.5 text-sm">
                                <span className="min-w-0 truncate text-slate-500">Due</span>
                                <span className="shrink-0 font-medium text-(--foreground)">{sum((i) => i.status === "unpaid" && i.dueDate >= meta.today)}</span>
                            </div>
                            <div className="flex items-center justify-between gap-3 py-1.5 text-sm">
                                <span className="min-w-0 truncate text-slate-500">Overdue</span>
                                <span className="shrink-0 font-medium text-(--foreground)">{sum((i) => i.status === "unpaid" && i.dueDate < meta.today)}</span>
                            </div>
                        </>
                    )}
                </Box>

                <Box title="Sales">
                    {cDeals.length === 0 ? (
                        <p className="text-sm text-slate-500">No open deals.</p>
                    ) : (
                        cDeals.map((d) => (
                            <ListRow key={d.id}>
                                <div className="flex items-center justify-between gap-3 py-1.5 text-sm">
                                    <span className="min-w-0 truncate text-slate-500">{`${d.name} (${(d.stage)})`}</span>
                                    <span className="shrink-0 font-medium text-(--foreground)">{inr(d.value)}</span>
                                </div>
                            </ListRow>
                        ))
                    )}
                </Box>

                <Box title="Hiring">
                    {cRoles.length === 0 ? (
                        <p className="text-sm text-slate-500">No open roles for this client.</p>
                    ) : (
                        cRoles.map((r) => (
                            <ListRow key={r.id}>
                                <div className="flex items-center justify-between gap-3 py-1.5 text-sm">
                                    <span className="min-w-0 truncate text-slate-500">{r.title}</span>
                                    <span className="shrink-0 font-medium text-(--foreground)">{`${candidates.filter((c) => c.roleId === r.id).length} candidates`}</span>
                                </div>
                                <div className="text-sm text-slate-500">{r.stage}</div>
                            </ListRow>
                        ))
                    )}
                </Box>
            </div>
        </div>
    );
}