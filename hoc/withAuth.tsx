import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../context/AuthContext';

const withAuth = <P extends object>(WrappedComponent: React.ComponentType<P>) => {
  const WithAuthComponent = (props: P) => {
    const { user, isLoading } = useAuth();
    const router = useRouter();

    // useEffect(() => {
    //   if (!isLoading && !user?.isAuthenticated) {
    //     router.replace('/login');
    //   }
    // }, [user, isLoading, router]);

    // if (isLoading || !user?.isAuthenticated) {
    //   return <div>Loading...</div>; // or a spinner component
    // }

    return <WrappedComponent {...props} />;
  };

  return WithAuthComponent;
};

export default withAuth;
