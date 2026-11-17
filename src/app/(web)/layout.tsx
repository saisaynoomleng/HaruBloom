import { Footer } from '@/components/shared/Footer';
import { Header } from '@/components/shared/Header';

export const WebLayout = ({ children }: LayoutProps<'/'>) => {
  return (
    <main>
      <Header />
      {children}
      <Footer />
    </main>
  );
};

export default WebLayout;
