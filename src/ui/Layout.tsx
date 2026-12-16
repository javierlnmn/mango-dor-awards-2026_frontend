import { type ReactNode } from 'react';

import Background from '@/ui/Background';
import Sidebar from '@/ui/Sidebar';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => (
  <div className="viewfinder relative min-h-[100dvh] w-full overflow-x-hidden text-white">
    <Background />
    <Sidebar />
    <main className="relative md:pl-56 xl:pl-64">{children}</main>
  </div>
);

export default Layout;
