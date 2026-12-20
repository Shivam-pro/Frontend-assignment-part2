import { useState, useContext } from 'react';
import { StoreContext } from '../context/StoreContext.jsx';
import Card from '../components/Card.jsx';
import { clients } from '../assets/assets.js';
import { AREAS, Button, StatusTag, AreaTag, Tabs, Box, ListRow, Avatar, EmptyState } from '../components/Ui.jsx';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const { countByStatus, role, getHomeItems, getNextCall } = useContext(StoreContext);
  const navigate = useNavigate()
  const items = getHomeItems(role.id);
  const counts = countByStatus(items);
  const [area, setArea] = useState("all");
  const [status, setStatus] = useState(null);
  const clientName = (id) => clients.find((c) => c.id === id)?.name ?? "All clients";
  const shown = items.filter((i) => (area === "all" || i.area === area) && (!status || i.status === status));
  const tabs = [{ id: "all", label: "All" }, ...role.apps.map((a) => ({ id: a, label: AREAS[a].label, dot: AREAS[a].dot }))];
  const nextCall = role.apps.includes("clients") ? getNextCall() : null;
  return (
    <div className='flex flex-col gap-4'>
      <p className="mt-1 text-slate-400 ">
        {items.length === 0 ? "Nothing needs your attention today" : `${items.length} ${items.length === 1 ? "thing needs" : "things need"} your attention today`}
      </p>
      <Card counts={counts} items={items} status={status} setStatus={setStatus} />
      <div className='md:flex md:flex-row flex flex-col gap-4'>
        <Box title="Needs your attention" className=''>
          <Tabs tabs={tabs} value={area} onChange={(a) => { setArea(a); setShowAll(false); }} />
          <div className="mt-3">
            {shown.length === 0 ? (
              <EmptyState title="You're all caught up" text="Nothing needs your attention today."
                action={status || area !== "all" ? <Button variant="outline" onClick={() => { setStatus(null); setArea("all"); }}>Clear filters</Button> : null} />
            ) : shown.map((i) => (
              <ListRow key={i.id} className="flex flex-col gap-2 md:grid md:grid-cols-[96px_1fr_130px_150px_112px] md:items-center md:gap-3">
                <div><AreaTag area={i.area} /></div>
                <div className="min-w-0">
                  <div className="truncate font-semibold text-(--foreground) ">{i.title}</div>
                  <div className="text-sm text-slate-400">{i.reason}</div>
                </div>
                <div className="flex items-center gap-2 text-sm text-(--foreground)">
                  <Avatar name={clientName(i.clientId)} />{clientName(i.clientId)}
                </div>
                <div><StatusTag status={i.status} /></div>
                <Button variant={i.action === "Open" ? "primary" : "outline"} className="w-full md:w-auto">{i.action}</Button>
              </ListRow>
            ))}
          </div>
        </Box>
        <div className='md:w-[30%] w-full'>
          <Box title="Next call">
              {nextCall ? (
                <div className="rounded-lg bg-blue-100 p-3 ">
                  <div className="font-semibold text-slate-900 ">{nextCall.title}</div>
                  <div className="text-sm text-slate-600 ">
                    {new Date(nextCall.startsAt).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}
                    {nextCall.minutes <= 60 && `, in ${nextCall.minutes} min`}
                  </div>
                  {nextCall.lastMessage && (
                    <div className="mt-2 flex gap-2 text-sm text-slate-80">
                      <Avatar name={clientName(nextCall.clientId)} /><p className='text-slate-900'>{nextCall.lastMessage.text}</p>
                    </div>
                  )}
                  <Button className="mt-3 w-full cursor-pointer" onClick={() => navigate("/clientcall",{state :{clientIdprop: nextCall.clientId}})}>Prepare for call</Button>
                </div>
              ) : <p className="text-sm text-slate-600 ">No calls scheduled.</p>}
            </Box>
        </div>
      </div>
    </div>
  )
}

export default Home
