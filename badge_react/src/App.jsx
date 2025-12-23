import React from 'react'

import Buttontheme from '../../week1/Buttontheme'
import TodoUi from './Todoapp/TodoUi'
import Json from './json_server/Json'
import { Route,Routes } from 'react-router-dom'
import AddName from './json_server/AddName'
import EditPage from './json_server/EditPage'
import Class from './Class'
import Timer from './Timer'
import Trafficlight from './Trafficlight'


const App = () => {
  return(
  <div>
    {/* <Routes>
     <Route path='/' element={<Json/>}/>
      <Route path='/addname' element={<AddName/>}/>
      <Route path='/edit/:id' element={<EditPage/>}/>
    
    </Routes> */}
    {/* <Class/> */}
{/* <T/>   */}
    {/* <TodoUi/> */}
    <Trafficlight/>
    
  </div>
  )
}

export default App