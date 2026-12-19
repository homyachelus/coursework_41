import './App.css'
import AddApplicationPage from './Pages/add/AddAplicaionPage'
import ApplicationPage from './Pages/app/ApplicationPage'
import LoginPage from './Pages/login/LoginPage'
import {Routes, Route} from 'react-router-dom'

function App() {

  return (
    <Routes>
      <Route path='/' element={<ApplicationPage/>}/>
      <Route path='/login' element={<LoginPage/>}/>
      <Route path='addapl' element={<AddApplicationPage/>}/>
    </Routes>
  )
}

export default App
