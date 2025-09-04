import '../styles/globals.css';
import Layout from '../components/Layout';
import type { AppContext, AppProps } from 'next/app';
import { AuthProvider } from '../context/AuthContext';

  return (
    <AuthProvider initialUser={pageProps.user}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </AuthProvider>
  );
}

MyApp.getInitialProps = async (appContext: AppContext) => {
  const appProps = await App.getInitialProps(appContext);
  const { ctx } = appContext;

  if (ctx.req) {

    return {
      ...appProps,
      pageProps: {
        ...appProps.pageProps,
        user: session.user || null,
      },
    };
  }

  return appProps;
};

export default MyApp;
