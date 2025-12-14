import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../Pages/Home";
import CreatePost from "../Pages/CreatePost";
import Nonexist from "../Pages/Nonexist";
import Protector from "./Protector";
import Login from "./Login";
import ReadPosts from "../Pages/ReadPosts";
import PostDisplay from "../Pages/PostDisplay";


const routes = createBrowserRouter([
    {
        path:"/",
        element:<App/>,
        errorElement:<Nonexist/>,
        children:[
            {
                index:true,
                element:<Home/>
            },
            {
                path:"createPosts",
                element:(
                    <Protector element={<CreatePost/>} />
                )
            },
            {
                path:"LogIn",
                element:<Login/>
            },
            {
                path:"readPosts",
                element:<ReadPosts/>,

            },
            {
                path:"readPosts/:postId",
                element:<PostDisplay/>,

            },
            
        ]
    }
])

export default routes;