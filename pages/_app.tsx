import '../styles/globals.css';
import Layout from '../components/Layout';
import type { AppContext, AppProps } from 'next/app';
import { AuthProvider } from '../context/AuthContext';
import { getIronSession } from 'iron-session';
import { sessionOptions } from '../lib/session';
import App from 'next/app';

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
  const appProps = await App.getInitialProps(appContext);
  const { ctx } = appContext;

  if (ctx.req) {
    const session = await getIronSession(ctx.req as any, ctx.res as any, sessionOptions);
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
