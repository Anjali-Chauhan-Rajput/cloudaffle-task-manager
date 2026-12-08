import { createBrowserRouter } from "react-router";
import Login from "./pages/login/login";
import Signup from "./pages/signup/signup";
import Tasks from "./pages/tasks/tasks";
import NotFound from "./pages/404/404"

export const router = createBrowserRouter([{
     path : '/',
     element : <Login/>
}
,{
    path : 'signup' ,
    element : <Signup/>
},{
    path : 'tasks' ,
    element : <Tasks/>
},
{
    path : '*' ,
    element : <NotFound />
}
]);