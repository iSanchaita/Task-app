import React from 'react'
import Navbar from './pages/Navbar'
import Footer from './pages/Footer'
import { Route, Routes } from 'react-router-dom'
import Users from './components/Users'
import Tasks from './components/Tasks'
import Pagenotdfound from './components/Pagenotdfound'
import TaskBot from './components/TaskBot'

const App = () => {
  return (
    <>
        {/*Adding a Bootstrap Navbar */}
       <Navbar/>  
         <Routes>
           <Route path='' element={<Users/>}/>
           <Route path='tasks' element={<Tasks/>}/>
           <Route path='users' element={<Users/>}/>
           <Route path="taskBot" element={<TaskBot/>}/>
           <Route path='*' element={<Pagenotdfound/>}/>
          </Routes> 
       <Footer/>
    </>
  )
}

export default App
