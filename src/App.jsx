import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import { useContext, useState, useEffect } from 'react';
import { StoreContext } from '../src/context/StoreContext.jsx';
import Projects from "./pages/Projects.jsx";
import Clients from "./pages/Clients.jsx";
import Hiring from "./pages/Hiring.jsx";
import Finance from "./pages/Finance.jsx";
import Sales from "./pages/Sales.jsx";
import Sidebar from './components/Sidebar.jsx';
// import { Projects, Clients, Hiring, Finance, Sales } from './pages/Section.jsx';
import { Moon, Sun } from 'lucide-react';
import ClientCall from './pages/ClientCall.jsx';

function App() {
  const { role, getRole } = useContext(StoreContext);
  const [theme, setTheme] = useState(localStorage.getItem("theme"))

  // Apply theme whenever it changes
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === "dark" ? "light" : "dark");
  };
  return (
    <div className='bg-(--background) h-screen flex flex-col text-(--foreground)'>
      <nav className='flex justify-between items-center py-4 px-6 border-b border-gray-300'>
        <div className='flex gap-2 items-center'>
          <h1 className='py-1 px-3 bg-(--primary) text-(--primary-light) font-bold text-2xl rounded-lg'>H</h1>
          <h1 className='text-xl font-bold'>Hub</h1>
        </div>
        <div className='flex items-center gap-6 '>
          <select name="role" id="role" className='outline outline-gray-300 px-4 py-2 cursor-pointer rounded-lg' value={role.id} onChange={(e)=>getRole(e.target.value)}>
            <option value="manager">Manager</option>
            <option value="editor">Editor</option>
            <option value="finance">Finance</option>
            <option value="recruiter">Recruiter</option>
            <option value="sales">Sales</option>
          </select>
          <button
            type="button"
            className='p-2 bg-(--muted) rounded-full cursor-pointer'
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun /> : <Moon />}
          </button>
        </div>
      </nav>
      <div className='flex flex-1 min-h-0'>
      <Sidebar/>
      <main className='flex-1 min-w-0 overflow-y-auto p-4'>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/projects' element={<Projects />} />
        <Route path='/clients' element={<Clients />} />
        <Route path='/hiring' element={<Hiring/>} />
        <Route path='/finance' element={<Finance />} />
        <Route path='/sales' element={<Sales />} />
        <Route path='/clientcall' element={<ClientCall />} />
      </Routes>
      </main>
      </div>

    </div>
  )
}

export default App
