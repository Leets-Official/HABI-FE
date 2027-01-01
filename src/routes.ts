import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  ...(process.env.NODE_ENV === 'development' ? [route('playground', 'routes/playground.tsx')] : []),
  // (main)
  index('routes/(main)/home.tsx'),
] satisfies RouteConfig;
