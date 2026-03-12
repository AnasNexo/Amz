import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  BarChart3,
  Users,
  Brain,
  ShoppingBag,
  Cpu,
} from 'lucide-react'

const links = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Sales', path: '/sales', icon: BarChart3 },
  { name: 'Customers', path: '/customers', icon: Users },
  { name: 'Predictions', path: '/predictions', icon: Brain },
  { name: 'Recommendations', path: '/recommendations', icon: ShoppingBag },
  { name: 'ML Dashboard', path: '/ml-dashboard', icon: Cpu },
]

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white shadow-lg p-5">
      <h1 className="text-2xl font-bold text-gray-800 mb-8">
        H&M AI Retail
      </h1>

      <nav className="space-y-2">
        {links.map((link) => {
          const Icon = link.icon

          return (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                  isActive
                    ? 'bg-black text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`
              }
            >
              <Icon size={20} />
              <span>{link.name}</span>
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidebar