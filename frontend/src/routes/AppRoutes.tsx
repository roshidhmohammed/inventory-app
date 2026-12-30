import { Route, Routes } from 'react-router-dom'
import AppLayout from '../layout/AppLayout'
import InventoryPage from '../pages/InventoryPage'

function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<InventoryPage />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
