import React, { useContext } from 'react'
import { StoreContext } from '../context/StoreContext'
import { House, FolderKanban, Users, Coins, UserGroup, ChartNoAxesCombined } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  const { role, page, setPage } = useContext(StoreContext);
  const navigate = useNavigate()

  function displayIcon(app){
    if(app === "projects"){
      return <FolderKanban size={20}/>
    }else if(app === "clients"){
      return <Users size={20}/>
    }else if(app === "finance"){
      return <Coins size={20}/>
    }else if(app === "hiring"){
      return <UserGroup size={20}/>
    }else{
      return <ChartNoAxesCombined size={20}/>
    }
  }

  return (
    <div className='md:w-[15%] w-[30%] p-4 border-r border-gray-300 h-full bg-(--sidebar)'>
      <Link to={"/"} className={`flex gap-2 cursor-pointer p-2 rounded-lg items-center ${page === "home" ? "bg-blue-100 text-black" : ""}`} onClick={() => {setPage("home")}}>
        <House size={20}/>
        <h1 className='font-semibold'>Home</h1>
      </Link>
      {role.apps.map((app, index) => {
        return (
          <Link to={`/${app}`} key={index} className={`flex gap-2 cursor-pointer p-2 rounded-lg items-center ${page === app ? "bg-blue-100 text-black" : ""}`} onClick={() => {setPage(app)}}>
            {displayIcon(app)}
            <h1 className='font-semibold'>{app}</h1>
          </Link>
        )
      })}
    </div>
  )
}

export default Sidebar
