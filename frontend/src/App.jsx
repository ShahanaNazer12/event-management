import { BrowserRouter,Routes,Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateEvent from "./pages/CreateEvent";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";



import ProtuctedRoute from "../utils/ProtectedRoute";
import Navbar from "./pages/components/Navbar";
import EventList from "./pages/EventList";
import EditEvent from "./pages/components/EditEvent";

function App(){

return(

<BrowserRouter>

<Navbar/>

<Routes>

<Route path="/" element={

  <Dashboard/>




}/>

{/* <Route path="/create" element={
<ProtuctedRoute>
  <CreateEvent/>

</ProtuctedRoute>


}/> */}

<Route path="/profile" element={<Profile/>}/>
<Route path="/create" element={<CreateEvent/>}/>
<Route path="/eventlist" element={<EventList/>}/>
<Route path="/editevent/:id" element={<EditEvent/>}/>

<Route path="/admin" element={

<AdminDashboard/>

}/>

<Route path="/loginnew" element={<Login/>}/>
<Route path="/register" element={<Register/>}/>

</Routes>

</BrowserRouter>

)

}

export default App