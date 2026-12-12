import { createBrowserRouter } from 'react-router-dom'
import DashboardPage from '../features/dashboard/pages/DashboardPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <DashboardPage />,
  },
])

export default router
