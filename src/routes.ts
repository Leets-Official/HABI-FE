import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  ...(process.env.NODE_ENV === 'development'
    ? [
        route('playground', 'routes/playground.tsx'),
        route('playground/keypad', 'routes/playground/keypad.tsx'),
        route('playground/input-field', 'routes/playground/input-field.tsx'),
      ]
    : []),
  // (main)
  index('routes/(main)/home.tsx'),
] satisfies RouteConfig;
