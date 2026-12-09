
import { useEffect, type ReactNode } from 'react';
import { useUser } from '../../../hooks/useUser';
import { useRouter } from 'expo-router';
import ThemedLoader from '@/components/themedloader';


type GuestOnlyProps = {
  children: ReactNode;
};

const GuestOnly = ({ children }: GuestOnlyProps) => {
  const { user, authchecked } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (authchecked && user !== null) {
      router.replace('/(dashboard)/books');
    }
  }, [authchecked, user, router]);

  if (!authchecked || user !== null) {
    return <ThemedLoader/>
  }

  return <>{children}</>;
};

export default GuestOnly;
