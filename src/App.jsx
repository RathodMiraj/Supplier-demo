import { Routes, Route } from "react-router-dom"
import Layout from "./components/Layout"
import Dashboard from "./pages/Dashboard"
import Home from "./pages/Home"
import Users from "./pages/Users"
import Documents from "./pages/Documents"
import Settings from "./pages/Settings"
import Suppliers from "./pages/Suppliers"
import ViewSupplier from "./pages/ViewSupplier"
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="home" element={<Home />} />
        <Route path="users" element={<Users />} />
        <Route path="documents" element={<Documents />} />
        <Route path="settings" element={<Settings />} />
        <Route path="suppliers" element={<Suppliers />} />
        <Route path="suppliers/:id" element={<ViewSupplier />} />
      </Route>
    </Routes>
  )
}
