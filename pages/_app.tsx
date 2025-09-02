import '../styles/globals.css';
import Layout from '../components/Layout';
import type { AppContext, AppProps } from 'next/app';
import { AuthProvider } from '../context/AuthContext';
import { getIronSession } from 'iron-session';
import { sessionOptions } from '../lib/session';

function MyApp({ Component, pageProps }: AppProps & { user: any }) {
  return (
    <AuthProvider initialUser={pageProps.user}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </AuthProvider>
  );
}

MyApp.getInitialProps = async (appContext: AppContext) => {
  const { ctx } = appContext;
  const session = await getIronSession(ctx.req as any, ctx.res as any, sessionOptions);

  return {
    pageProps: {
      user: session.user || null,
    },
  };
};

export default MyApp;
