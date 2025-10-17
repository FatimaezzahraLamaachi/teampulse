import React from "react";
import { useRoutes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import MembersList from "./pages/Members/List";
import MemberProfile from "./pages/Members/Profile";
import AddMember from "./pages/Members/New";
import TasksList from "./pages/Tasks/List";
import { Link } from "react-router-dom";


export default function App(){
  const routes = useRoutes([
    {path:"/" ,element:<Dashboard/>},
    {path:"/members" ,element:<MembersList/>},
    {path:"/members/new" ,element:<AddMember/>},
    {path:"/members/:id" ,element:<MemberProfile/>},
    {path:"/tasks" ,element:<TasksList/>},

  ]);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="p-4 bg-white shadow">
        <nav className="container mx-auto flex gap-4">
          <Link to="/">Dashboard</Link>
          <Link to="/members">Members</Link>
          <Link to="/tasks">Tasks</Link>
        </nav>
      </header>
      <main className="container mx-auto p-4">
        {routes}
      </main>
    </div>
  );
}