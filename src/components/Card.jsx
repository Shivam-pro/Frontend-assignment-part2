import { STATUSES } from "./Ui.jsx"
const Card = ({status, counts, setStatus}) => {
    return (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {Object.keys(STATUSES).map((s) => (
                <button key={s} onClick={() => setStatus(status === s ? null : s)} aria-pressed={status === s}
                    className={`rounded-lg border bg-(--surface) p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${status === s ? "border-indigo-600" : "border-gray-300 hover:border-gray-400"}`}>
                    <div className="text-sm font-semibold text-(--foreground) ">{s === "waiting_client" ? "Waiting on clients" : STATUSES[s].label}</div>
                    <div className={`mt-1 text-3xl font-bold ${STATUSES[s].num}`}>{counts[s]}</div>
                </button>
            ))}
        </div>
    )
}

export default Card
