import { createContext, useState } from "react";
import { roles, meta, tasks, candidates, roleOpenings, clients, users, messages, invoices, calls, deals } from "../assets/assets.js";

export const StoreContext = createContext();

export const StoreProvider = ({ children }) => {
    const [role, setRole] = useState({
        id: "manager",
        label: "Manager",
        apps: ["projects", "clients", "finance", "hiring", "sales"]
    });
    const [page, setPage] = useState("home");
    const RANK = { overdue: 0, stalled: 1, waiting_client: 2, waiting_us: 3 }

    const getRole = (role) => {
        setRole(roles.find((r) => r.id === role))
    }

    const DAY = 24 * 60 * 60 * 1000;
    const at = (s) => new Date(s + "T00:00:00");
    const TODAY = at(meta.today);
    const daysBetween = (a, b) => Math.round((a - b) / DAY);
    // const daysSince = (s) => daysBetween(TODAY, at(s));
    const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

    const inr = (n) => "₹" + n.toLocaleString("en-IN");
    const fmtDate = (s) => at(s).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

    const clientName = (id) => clients.find((c) => c.id === id)?.name ?? "Internal";
    const userName = (id) => users.find((u) => u.id === id)?.name ?? "Unassigned";

    const dueText = (s) => {
        const n = daysFromToday(s);
        return n < 0 ? `Overdue by ${plural(-n, "day")}` : n === 0 ? "Due today" : `Due in ${plural(n, "day")}`;
    };

    function getAttentionItems() {
        const items = [];

        tasks.filter((t) => t.status === "open").forEach((t) => {
            const due = t.dueDate ? at(t.dueDate) : null;
            const left = due ? daysBetween(due, TODAY) : null;
            const age = daysBetween(TODAY, at(t.requestedOn));
            let status, reason;
            if (due && left < 0) { status = "overdue"; reason = `Overdue by ${plural(-left, "day")}`; }
            else if (left === null || left <= 3) {
                status = t.owner === "client" ? "waiting_client" : "waiting_us";
                reason = t.owner === "client" ? `Requested ${plural(age, "day")} ago`
                    : left === 0 ? "Due today" : left === null ? `Open for ${plural(age, "day")}` : `Due in ${plural(left, "day")}`;
            } else return;
            items.push({
                id: t.id, area: t.area, title: t.title, reason, clientId: t.clientId, status,
                action: status === "waiting_client" ? "Nudge" : "Open", sort: left ?? 0,
            });
        });

        invoices.filter((i) => i.status === "unpaid" && at(i.dueDate) <= TODAY).forEach((i) => {
            const n = daysBetween(TODAY, at(i.dueDate));
            items.push({
                id: i.id, area: "finance", title: `Invoice ${i.number}, ${inr(i.amount)}`, reason: `Unpaid for ${plural(n, "day")}`,
                clientId: i.clientId, status: "waiting_client", action: "Send reminder", sort: -n
            });
        });

        candidates.filter((c) => c.awaiting === "us" && daysBetween(TODAY, at(c.lastContact)) >= 3).forEach((c) => {
            const role = roleOpenings.find((r) => r.id === c.roleId);
            items.push({
                id: c.id, area: "hiring", title: `${role.title} candidate`, reason: `No reply for ${plural(daysBetween(TODAY, at(c.lastContact)), "day")}`,
                clientId: role.clientId, status: "waiting_us", action: "Reply", sort: 0
            });
        });

        deals.filter((d) => d.stage !== "won" && daysBetween(TODAY, at(d.lastActivity)) >= 14).forEach((d) => {
            const n = daysBetween(TODAY, at(d.lastActivity));
            items.push({
                id: d.id, area: "sales", title: `${d.name}, ${inr(d.value)}`, reason: `No activity for ${plural(n, "day")}`,
                clientId: d.clientId, status: "stalled", action: "Follow up", sort: -n
            });
        });

        return items.sort((a, b) => RANK[a.status] - RANK[b.status] || a.sort - b.sort);
    }

    const countByStatus = (items) =>
        items.reduce((acc, i) => ({ ...acc, [i.status]: (acc[i.status] || 0) + 1 }), { overdue: 0, waiting_client: 0, waiting_us: 0, stalled: 0 });

    const getHomeItems = () => {
        return getAttentionItems().filter((i) => role.apps.includes(i.area));
    };

    function getClientItems(clientId) {
        const out = { client: [], us: [] };
        const fmt = (d) => d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
        const NO_DATE = 9e15;

        tasks.filter((t) => t.clientId === clientId && t.status === "open").forEach((t) => {
            const due = t.dueDate ? at(t.dueDate) : null;
            const late = due && due < TODAY;
            out[t.owner].push({
                id: t.id, area: t.area, title: t.title, overdue: !!late,
                reason: fmt(due),
            });
        });

        invoices.filter((i) => i.clientId === clientId && i.status === "unpaid").forEach((i) => {
            const due = at(i.dueDate);
            const late = due <= TODAY;
            out.client.push({
                id: i.id, area: "finance", title: `Invoice ${i.number}, ${inr(i.amount)}`, overdue: late,
                reason: fmt(due),
            });
        });

        candidates.forEach((c) => {
            const role = roleOpenings.find((r) => r.id === c.roleId);
            if (role.clientId !== clientId) return;
            const last = at(c.lastContact)
            out[c.awaiting].push({
                id: c.id, area: "hiring", title: `${role.title}: ${c.name}`, overdue: false, sort: NO_DATE,
                reason: fmt(last),
            });
        });

        Object.values(out).forEach((list) => list.sort((a, b) => b.overdue - a.overdue || a.sort - b.sort));
        return out;
    }
    function getLatestFromClients(limit = 3) {
        const seen = new Set();
        return [...messages].filter((m) => m.fromClient).filter((m) => !seen.has(m.clientId) && seen.add(m.clientId)).slice(0, limit);
    }

    function getLastClientMessage(clientId) {
        return getLatestFromClients(99).find((m) => m.clientId === clientId);
    }

    function getNextCall() {
        const now = new Date(`${meta.today}T${meta.now}:00`);
        const call = [...calls].sort((a, b) => a.startsAt.localeCompare(b.startsAt)).find((c) => new Date(c.startsAt) >= now);
        if (!call) return null;
        return { ...call, minutes: Math.round((new Date(call.startsAt) - now) / 60000), lastMessage: getLastClientMessage(call.clientId) };
    }

    const value = {
        role,
        page,
        setPage,
        setRole,
        getRole,
        countByStatus,
        getHomeItems,
        clientName,
        at,
        inr,
        fmtDate,
        userName,
        getClientItems,
        getLastClientMessage,
        getNextCall,
    }
    return (
        <StoreContext.Provider value={value}>
            {children}
        </StoreContext.Provider>
    )
}