import { NavLink } from 'react-router-dom';
import { UsersIcon, ClipboardListIcon, ShoppingCartIcon, CogIcon } from '@heroicons/react/24/outline';

const navigation = [
  { name: 'Users', href: '/dashboard/users', icon: UsersIcon },
  { name: 'Listings', href: '/dashboard/listings', icon: ClipboardListIcon },
  { name: 'Orders', href: '/dashboard/orders', icon: ShoppingCartIcon },
  { name: 'Settings', href: '/dashboard/settings', icon: CogIcon },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

export default function Sidebar() {
  return (
    <div className="flex flex-col w-64 bg-gray-800">
      <div className="flex items-center justify-center h-16 bg-gray-900">
        <span className="text-2xl font-bold text-white">Admin</span>
      </div>
      <div className="flex flex-col flex-1 overflow-y-auto">
        <nav className="flex-1 px-2 py-4 bg-gray-800">
          {navigation.map((item) => (
            <NavLink key={item.name} to={item.href} className={({ isActive }) => classNames( isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white', 'group flex items-center px-2 py-2 text-sm font-medium rounded-md' )}>
              <item.icon className="w-6 h-6 mr-3 text-gray-400 group-hover:text-gray-300" aria-hidden="true" />
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}