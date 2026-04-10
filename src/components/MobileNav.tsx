import { Link, useLocation } from 'react-router-dom';
import { Home, Calendar, BookOpen, Users, MessageSquare } from 'lucide-react';
import { cn } from '../lib/utils';

const MOBILE_LINKS = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'Classes', path: '/classes', icon: Calendar },
  { name: 'Book', path: '/book', icon: BookOpen },
  { name: 'Trainers', path: '/trainers', icon: Users },
  { name: 'Contact', path: '/contact', icon: MessageSquare },
];

export function MobileNav() {
  const location = useLocation();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-charcoal/95 backdrop-blur-md border-t border-white/10 z-50 px-4 py-2">
      <div className="flex justify-between items-center max-w-md mx-auto">
        {MOBILE_LINKS.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'flex flex-col items-center gap-1 p-2 transition-colors',
                isActive ? 'text-power-red' : 'text-white/60'
              )}
            >
              <Icon className="w-6 h-6" />
              <span className="text-[10px] font-medium uppercase tracking-tighter">
                {link.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
