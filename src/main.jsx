import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

// Correct Imports according to your folder structure
import Root from './component/root/Root.jsx';
import Home from './component/homee/Home.jsx';
import Mobiles from './Mobiles.jsx';
import Laptops from './component/laptops/Laptops.jsx';
import Users from './component/user/User.jsx';                    // ← এখানে User.jsx
import UserDetails from "./component/userDetailes/userDetailes.jsx";   // ← সব ছোট হাতের অক্ষর মিলিয়ে // userDetails ফোল্ডার + userDetails.jsx
import User2 from './component/user2/User2.jsx';
import Posts from './component/posts/Posts.jsx';
import PostDetail from './component/postDetail/PostDetail.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'mobile', Component: Mobiles },
      { path: 'laptop', Component: Laptops },

      {
        path: 'user',
        loader: () => fetch('https://jsonplaceholder.typicode.com/users'),
        Component: Users
      },



      {
        path: 'user2',
        element: (
          <Suspense fallback={<h2>Loading users with Suspense...</h2>}>
            <User2 />
          </Suspense>
        )
      }


    ]
  },
{
        path: '*',
        element: <h3>Not Found: 404 Status</h3>
      },
  {
    path: '/user/:userId',
    loader: async ({ params }) => {
      const res = await fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`);
      if (!res.ok) throw new Response("User not found", { status: 404 });
      return res.json();

    },

    Component: UserDetails,
  },





  { path: 'about', element: <div>About me here</div> },
  { path: 'blogs', element: <div>All my blogs are here</div> },

  {
    path: 'posts',
    loader: () => fetch('https://jsonplaceholder.typicode.com/posts'),
    Component: Posts
  },



  {
    path: 'posts/:postId',
    loader: ({ params }) => fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
    Component: PostDetail
  }



]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
