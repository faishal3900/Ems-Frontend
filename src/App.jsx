
import { createBrowserRouter, Route, RouterProvider, Routes } from 'react-router-dom';
import Home from './Components/Home';
import AddEmploye from './Components/AddEmploye';
import AllEmploye from './Components/AllEmploye';
import EditEmploye from './Components/EditEmploye';




const App = () => {

  const router = createBrowserRouter([

    {
      path: "/",
      element: <Home />,
    },

    {
      path: "/add-employe",
      element: <AddEmploye />,
    },
    {
      path: "/all-employe",
      element: <AllEmploye />,
    },
    {
      path: "/edit-employe/:id",
      element: <EditEmploye />,
    },
  ])

  // <Routes>
  // <Route path="/profile/:id" element={<Profile />} />
  //   <Route path="/" element={<LoginPopup />} /> n
  //   <Route path="/home" element={<Home />} />
  //   <Route path="/create" element={<Create />} />
  //   <Route path="/profile" element={<Profile />} />
  // </Routes>

  return <RouterProvider router={router} />

}

export default App;
