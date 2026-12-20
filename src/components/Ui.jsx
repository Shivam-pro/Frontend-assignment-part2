// Design-system components: Button, StatusTag, AreaTag, Card, Tabs, ListRow, Avatar, EmptyState.

export const AREAS = {
  projects: { label: "Projects", dot: "bg-indigo-500", tag: "bg-indigo-50 text-indigo-700 " },
  clients: { label: "Clients", dot: "bg-teal-500", tag: "bg-teal-50 text-teal-700 " },
  finance: { label: "Finance", dot: "bg-green-500", tag: "bg-green-50 text-green-700 " },
  hiring: { label: "Hiring", dot: "bg-orange-500", tag: "bg-orange-50 text-orange-700 " },
  sales: { label: "Sales", dot: "bg-pink-500", tag: "bg-pink-50 text-pink-700 " },
};

export const STATUSES = {
    overdue: { label: "Overdue", num: "text-(--overdue)", tag: "bg-red-50 text-red-700" },
    waiting_client: { label: "Waiting on client", num: "text-amber-600", tag: "bg-amber-50 text-amber-800" },
    waiting_us: { label: "Waiting on us", num: "text-indigo-600 ", tag: "bg-indigo-50 text-indigo-700 " },
    stalled: { label: "Stalled", num: "text-slate-600 ", tag: "bg-slate-100 text-slate-700 " },
};

const TONES = {
  green: "bg-green-50 text-green-700",
  red: "bg-red-50 text-red-700",
  amber: "bg-amber-50 text-amber-800",
  indigo: "bg-indigo-50 text-indigo-700",
  teal: "bg-teal-50 text-teal-700",
  slate: "bg-slate-100 text-slate-700",
};

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ";

export function Button({ variant = "primary", className = "", ...props }) {
  const styles = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700",
    outline: "border border-indigo-600 text-indigo-700 hover:bg-indigo-50 ",
  };
  return <button className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${styles[variant]} ${focus} ${className}`} {...props} />;
}

export const StatusTag = ({ status }) => (
  <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUSES[status].tag}`}>{STATUSES[status].label}</span>
);

export const AreaTag = ({ area }) => (
  <span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium ${AREAS[area].tag}`}>
    <span className={`h-1.5 w-1.5 rounded-full ${AREAS[area].dot}`} />{AREAS[area].label}
  </span>
);

export const Box = ({ title, action, children, className = "" }) => (
  <section className={`rounded-lg border border-slate-200 bg-(--surface) p-4  ${className}`}>
    {(title || action) && (
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-(--foreground) ">{title}</h2>{action}
      </div>
    )}
    {children}
  </section>
);

export function Tabs({ tabs, value, onChange }) {
  return (
    <div role="tablist" className="flex gap-2 overflow-x-auto pb-1">
      {tabs.map((t) => (
        <button key={t.id} role="tab" aria-selected={value === t.id} onClick={() => onChange(t.id)}
          className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium ${focus} ${
            value === t.id ? "border-indigo-600 bg-indigo-600 text-white"
              : "border-gray-300 bg-white text-slate-700 hover:bg-slate-50"}`}>{t.label}
        </button>
      ))}
    </div>
  );
}

export const ListRow = ({ className = "", ...props }) => (
  <div className={`border-b border-slate-100 py-3 last:border-0  ${className}`} {...props} />
);

export const Avatar = ({ name }) => (
  <span aria-hidden className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-teal-50 text-sm font-semibold text-teal-700 ">
    {name?.[0] ?? "?"}
  </span>
);

export const EmptyState = ({ title, text, action }) => (
  <div className="flex flex-col items-center px-4 py-12 text-center">
    <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-2xl text-green-600  ">✓</span>
    <h3 className="text-lg font-semibold text-(--foreground) ">{title}</h3>
    <p className="mt-1 text-sm text-slate-600 ">{text}</p>
    {action && <div className="mt-4">{action}</div>}
  </div>
);

export const Input = ({ label, className = "", ...props }) => (
  <label className={`block ${className}`}>
    <span className="sr-only">{label}</span>
    <input className={`w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-500  ${focus}`} {...props} />
  </label>
);

export const Badge = ({ tone = "slate", children }) => (
  <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${TONES[tone]}`}>{children}</span>
);

export const ProgressBar = ({ value, bar = "bg-indigo-600" }) => (
  <div className="h-1.5 w-full rounded-full bg-slate-200">
    <div className={`h-full rounded-full ${bar}`} style={{ width: `${value}%` }} />
  </div>
);