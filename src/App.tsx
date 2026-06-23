import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Todos from "./routes/todos/components/Todos";
import Profile from "./routes/profile/Profile";
import Home from "./routes/home/Home";
import NotFound from "./routes/NotFound";
import Profiles from "./routes/profile/Profiles";
import Sample from "./routes/sample/Sample";

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
    errorElement: <NotFound />
  },
  {
    path: '/profiles',
    element: <Profiles />,
    children: [
      {
        path: '/profiles/:profileId',
        element: <Profile />
      }
    ],
  },
  {
    path: '/todos',
    element: <Todos />
  },
  {
    path: '/sample',
    element: <Sample />
  }
]);

export default function App() {

  return(
    <RouterProvider router={router} />
  );
}