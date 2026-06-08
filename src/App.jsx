import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Routes, Route, Router, BrowserRouter } from 'react-router-dom';

import Navbar from './components/Navbar';
import AuthRoutes from './routes/Auth.routes';
import UserRoutes from './routes/User.routes';
import OtherRoutes from './routes/Others.routes';


function App() {
  const AllRoutes = [
    ...AuthRoutes,
    ...UserRoutes,
    ...OtherRoutes
  ];
  console.log(AllRoutes);

  return (
    <>
      {/* <ToastContainer /> */}
      <Navbar />

      <Routes>
        {AllRoutes.map((route, index) => (
          <Route
            key={index}
            {...route}
          />
        ))}
      </Routes>

    </>
  );
}

export default App;