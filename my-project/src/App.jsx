import React from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import {Routes,Route, useLocation} from 'react-router-dom'
import Footer from './components/Footer'
import AllRooms from './pages/AllRooms'
import RoomDetails from './pages/RoomDetails'
import Bookings from './pages/Bookings'
import HotelReg from './pages/HotelReg'
import Layout from './pages/hotelOwner/Layout'
import Dashboard from './pages/hotelOwner/dashboard'
import AddRoom from './pages/hotelOwner/addRoom'
import ListRoom from './pages/hotelOwner/ListRoom'


function App() {
  
const  isOwnerPath = useLocation().pathname === '/owner';


  return (
    <div>
     {!isOwnerPath && <Navbar />}
     {false && <HotelReg/>}

     <div className='min-h-[70vh]'>
      
        <Routes>
          <Route path="/" element={  <Home/>  } />
           <Route path="/rooms" element={  <AllRooms/>  } />
            <Route path="/room/:id" element={  <RoomDetails/>  } />
              <Route path="/my-bookings" element={  <Bookings/>  } />
              <Route path="/owner" element={  <Layout/>  } >
                  <Route index element={  <Dashboard/>  } />
                   <Route path="add-room" element={  <AddRoom/>  } />
                   <Route path="list-room" element={  <ListRoom/>  } />
              </Route>
        </Routes>
     </div>
      <Footer />
    </div>
  )
}

export default App
