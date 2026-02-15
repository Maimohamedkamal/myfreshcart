'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function DynamicTitle() {
  const pathname = usePathname();

  useEffect(() => {
    switch (pathname) {
      case '/':
        document.title = 'Home';
        break;
      case '/products':
        document.title = 'Products ';
        break;
      case '/cart':
        document.title = 'Cart';
        break;
      case '/brand':
        document.title = 'Brand';
        break;
        
        case '/categories':
          document.title = 'Categories';
          break;
        case '/wishlist':
          document.title = 'Wishlist';
          break;

      default:
        document.title = 'MyStore';
    }
  }, [pathname]);

  return null; // مش هيعرض أي حاجة في الصفحة
}
