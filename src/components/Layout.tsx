import { Outlet } from 'react-router-dom';
import { Navigation } from './navigation/Navigation';

interface LayoutProps {
  children?: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-eclat-cream">
      <Navigation />
      <main id="main-content" className="pt-0">
        <Outlet />
        {children}
      </main>
    </div>
  );
}