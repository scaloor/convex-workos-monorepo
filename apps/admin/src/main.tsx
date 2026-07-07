import { StrictMode } from 'react';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { ConvexProvider, ConvexReactClient } from 'convex/react';
import { createRootRoute, createRoute, createRouter, Link, Outlet, RouterProvider } from '@tanstack/react-router';
import './styles.css';

const rootRoute = createRootRoute({
  component: () => (
    <main className="shell">
      <header>
        <strong>convex-workos-monorepo</strong>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
        </nav>
      </header>
      <Outlet />
    </main>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about',
  component: About,
});

const routeTree = rootRoute.addChildren([indexRoute, aboutRoute]);
const router = createRouter({ routeTree });

function Card(props: { title: string; children: ReactNode }) {
  return (
    <section className="card">
      <h2>{props.title}</h2>
      {props.children}
    </section>
  );
}

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function Home() {
  return (
    <Card title="Admin App">
      <p>TanStack Router frontend wired for Convex and ready for WorkOS AuthKit token bridging.</p>
      <p className="muted">Convex URL configured: {String(Boolean(import.meta.env.VITE_CONVEX_URL))}</p>
    </Card>
  );
}

function About() {
  return (
    <Card title="Template decisions">
      <ul>
        <li>Bun workspaces orchestrated by Turborepo.</li>
        <li>Convex backend is shared from <code>packages/backend</code>.</li>
        <li>WorkOS JWT validation lives in Convex auth config.</li>
      </ul>
    </Card>
  );
}

const convexUrl = import.meta.env.VITE_CONVEX_URL;
const app = <RouterProvider router={router} />;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {convexUrl ? <ConvexProvider client={new ConvexReactClient(convexUrl)}>{app}</ConvexProvider> : app}
  </StrictMode>,
);
