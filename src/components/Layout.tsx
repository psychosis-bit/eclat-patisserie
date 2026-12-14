import { Outlet } from 'react-router-dom';
import { Navigation } from './navigation/Navigation';
import { useLocation } from 'react-router-dom';

interface LayoutProps {
  children?: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  
  return (
    <div className="min-h-screen bg-eclat-cream">
      {!isAdminRoute && <Navigation />}
      <main id="main-content" className={isAdminRoute ? 'pt-24' : 'pt-0'}>
        <Outlet />
        {children}
      </main>
    </div>
  );
}