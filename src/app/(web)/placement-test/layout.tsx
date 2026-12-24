import { QueryProvider } from '@/components/QueryProvider';

const PlacementTestLayout = ({ children }: LayoutProps<'/placement-test'>) => {
  return <QueryProvider>{children}</QueryProvider>;
};

export default PlacementTestLayout;
