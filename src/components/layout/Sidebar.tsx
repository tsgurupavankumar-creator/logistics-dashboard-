import { LayoutDashboard, Leaf } from 'lucide-react';
import Link from 'next/link';

const navItems = [
  { name: 'Overview', icon: LayoutDashboard, href: '#', active: true },
];

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-sidebar-bg border-r border-border-color flex flex-col z-20">
      <div className="h-16 flex items-center px-6 border-b border-border-color gap-3">
        <Leaf className="w-6 h-6 text-primary" />
        <span className="text-xl font-display font-bold text-primary-text tracking-tight">GreenRoute</span>
      </div>
      
      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium text-sm transition-colors ${
              item.active 
                ? 'bg-primary/10 text-primary' 
                : 'text-secondary-text hover:bg-white/5 hover:text-primary-text'
            }`}
          >
            <item.icon className={`w-5 h-5 ${item.active ? 'text-primary' : 'text-secondary-text'}`} />
            {item.name}
          </Link>
        ))}
      </div>

      <div className="p-4 border-t border-border-color">
        <div className="bg-card-bg rounded-lg p-4 border border-border-color">
          <p className="text-xs text-secondary-text mb-1 uppercase font-bold tracking-wider">Mission 2027</p>
          <div className="flex items-end justify-between mb-2">
            <span className="text-sm font-medium text-primary-text">Zero Emissions</span>
            <span className="text-xs font-mono text-success">On Track</span>
          </div>
          <div className="w-full bg-dark-bg h-1.5 rounded-full overflow-hidden">
            <div className="bg-success h-full rounded-full" style={{ width: '65%' }} />
          </div>
        </div>
      </div>
    </aside>
  );
}
