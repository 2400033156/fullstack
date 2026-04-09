import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import {
  BookOpen,
  Users,
  FileText,
  BarChart3,
  Calendar,
  MessageSquare,
  Award,
  Briefcase,
  Settings,
} from 'lucide-react';

interface SidebarItem {
  icon: React.ReactNode;
  label: string;
  href: string;
  roles: string[];
}

const sidebarItems: SidebarItem[] = [
  {
    icon: <BookOpen className="h-5 w-5" />,
    label: 'Dashboard',
    href: '/dashboard',
    roles: ['student', 'mentor', 'employer', 'admin'],
  },
  {
    icon: <Briefcase className="h-5 w-5" />,
    label: 'Internships',
    href: '/internships',
    roles: ['student', 'employer', 'admin'],
  },
  {
    icon: <FileText className="h-5 w-5" />,
    label: 'Applications',
    href: '/applications',
    roles: ['student', 'employer', 'admin'],
  },
  {
    icon: <Users className="h-5 w-5" />,
    label: 'My Interns',
    href: '/interns',
    roles: ['mentor', 'employer'],
  },
  {
    icon: <Award className="h-5 w-5" />,
    label: 'Evaluations',
    href: '/evaluations',
    roles: ['mentor', 'employer', 'student'],
  },
  {
    icon: <BarChart3 className="h-5 w-5" />,
    label: 'Analytics',
    href: '/analytics',
    roles: ['employer', 'admin'],
  },
  {
    icon: <Calendar className="h-5 w-5" />,
    label: 'Schedule',
    href: '/schedule',
    roles: ['student', 'mentor'],
  },
  {
    icon: <MessageSquare className="h-5 w-5" />,
    label: 'Messages',
    href: '/messages',
    roles: ['student', 'mentor', 'employer'],
  },
  {
    icon: <Settings className="h-5 w-5" />,
    label: 'Settings',
    href: '/settings',
    roles: ['student', 'mentor', 'employer', 'admin'],
  },
];

interface SidebarProps {
  activeItem: string;
  onItemClick: (href: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeItem, onItemClick }) => {
  const { user } = useAuth();

  const visibleItems = sidebarItems.filter(item => 
    item.roles.includes(user?.role || '')
  );

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-full">
      <nav className="mt-8 px-4">
        <ul className="space-y-2">
          {visibleItems.map((item) => (
            <li key={item.href}>
              <button
                onClick={() => onItemClick(item.href)}
                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  activeItem === item.href
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <span className="mr-3">{item.icon}</span>
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;