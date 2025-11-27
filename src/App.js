import Loginpage from './Loginpage';
import Loginsucc from './Loginsucc';
import { Signupsucc } from './Signupsucc';
import { createBrowserRouter, RouterProvider } from "react-router-dom";

function App() {
  
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Loginpage/>
    },
   {
      path: '/loginsucc',
      element: <Loginsucc />
    },
    {
      path: '/signupsucc',
      element: <Signupsucc />
    }
  ]);

  return (
    <div className='App'>
<RouterProvider router={router} />

    </div>
  );
}
export default App;
