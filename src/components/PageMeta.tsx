import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const BASE_DESCRIPTION = 'Haute Couture Cakes & Bespoke Pastries. Handcrafted luxury cakes for life\'s most precious moments.';

const routeMeta: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'ÉCLAT PATISSERIE | Haute Couture Cakes & Bespoke Pastries',
    description: BASE_DESCRIPTION,
  },
  '/cakes': {
    title: 'Our Collection | ÉCLAT PATISSERIE',
    description: 'Discover our complete collection of handcrafted luxury cakes. From signature creations to seasonal specialties.',
  },
  '/customizer': {
    title: 'Bespoke 3D Cake Customizer | ÉCLAT PATISSERIE',
    description: 'Design your dream cake in real-time 3D. Choose flavors, tiers, frosting, decorations, and personalized inscriptions.',
  },
  '/checkout': {
    title: 'Checkout | ÉCLAT PATISSERIE',
    description: 'Secure checkout for your custom cake order. Multiple payment options available.',
  },
  '/track': {
    title: 'Track Your Order | ÉCLAT PATISSERIE',
    description: 'Track your cake order status in real-time. Enter your order reference and email to see live updates.',
  },
  '/admin': {
    title: 'Admin Dashboard | ÉCLAT PATISSERIE',
    description: 'Admin dashboard for managing orders and bakery operations.',
  },
};

export function PageMeta() {
  const location = useLocation();
  
  useEffect(() => {
    // Find matching route meta (exact match first, then pattern match for dynamic routes)
    let meta = routeMeta[location.pathname];
    
    // Handle dynamic routes
    if (!meta) {
      if (location.pathname.startsWith('/cake/')) {
        meta = {
          title: 'Cake Details | ÉCLAT PATISSERIE',
          description: 'View detailed information about this handcrafted luxury cake including flavors, sizes, ingredients, and customization options.',
        };
      } else if (location.pathname.startsWith('/admin/')) {
        meta = routeMeta['/admin'];
      }
    }
    
    // Fallback to home meta
    if (!meta) {
      meta = routeMeta['/'];
    }
    
    // Update document title
    document.title = meta.title;
    
    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', meta.description);
    }
    
    // Update Open Graph tags
    const updateOGTag = (property: string, content: string) => {
      const tag = document.querySelector(`meta[property="${property}"]`);
      if (tag) tag.setAttribute('content', content);
    };
    
    updateOGTag('og:title', meta.title);
    updateOGTag('og:description', meta.description);
    updateOGTag('og:url', window.location.href);
    
    // Update Twitter tags
    const updateTwitterTag = (name: string, content: string) => {
      const tag = document.querySelector(`meta[name="${name}"]`);
      if (tag) tag.setAttribute('content', content);
    };
    
    updateTwitterTag('twitter:title', meta.title);
    updateTwitterTag('twitter:description', meta.description);
    updateTwitterTag('twitter:url', window.location.href);
    
    // Update canonical URL
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', window.location.href);
    }
  }, [location.pathname]);
  
  return null;
}

export default PageMeta;