import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import { useContext } from 'react';
import { StoreContext } from '../src/context/StoreContext.jsx';
import Projects from "./pages/Projects.jsx";
import Clients from "./pages/Clients.jsx";
import Hiring from "./pages/Hiring.jsx";
import Finance from "./pages/Finance.jsx";
import Sales from "./pages/Sales.jsx";

function App() {
  const { text } = useContext(StoreContext);
  console.log(text)
  return (
    <div className='bg-(--background)'>
      <nav className='flex justify-between py-4 px-6'>
        <div className='flex gap-2 items-center'>
          <h1 className='py-1 px-2 bg-(--primary) text-(--primary-light) font-bold text-2xl rounded-lg'>H</h1>
          <h1 className='text-xl font-bold'>Hub</h1>
        </div>
        <div>
          <select name="role" id="role">
            <option value="manager">Manager</option>
            <option value="editor">Editor</option>
            <option value="finance">Finance</option>
            <option value="recruiter">Recruiter</option>
            <option value="sales">Sales</option>
          </select>
          <div>

          </div>
        </div>
      </nav>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/projects' element={<Projects />} />
        <Route path='/client' element={<Clients />} />
        <Route path='/hiring' element={<Hiring/>} />
        <Route path='/finance' element={<Finance />} />
        <Route path='/sales' element={<Sales />} />
      </Routes>

    </div>
  )
}

export default App
