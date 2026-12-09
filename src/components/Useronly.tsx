import { useEffect, type ReactNode } from 'react';
import { useUser } from '../../hooks/useUser';
import { useRouter } from 'expo-router';
import ThemedLoader from './themedloader';


type UserOnlyProps = {
  children: ReactNode;
};

const UserOnly = ({ children }: UserOnlyProps) => {
  const { user, authchecked } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (authchecked && user === null) {
      router.replace('/login');
    }
  }, [authchecked, user, router]);

  if (!authchecked || user === null) {
    return
     <ThemedLoader/>
  }

  return <>{children}</>;
};

export default UserOnly;
