import '../styles/globals.css';
import Layout from '../components/Layout';
import type { AppContext, AppProps } from 'next/app';
import { AuthProvider } from '../context/AuthContext';
import { getIronSession, IronSession } from 'iron-session';
import { sessionOptions } from '../lib/session';
import App from 'next/app';
import { User } from '../types';

function MyApp({ Component, pageProps }: AppProps & { user: User | null }) {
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
    const session: IronSession<{ user?: User & { isAuthenticated: boolean } }> = await getIronSession(
      ctx.req as any,
      ctx.res as any,
      sessionOptions
    );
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
