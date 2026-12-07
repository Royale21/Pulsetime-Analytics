export const APP_NAME = "Pulseboard";

export const ROUTES = {
  dashboard: "/dashboard",
  analytics: "/analytics",
  realtime: "/realtime",
  audience: "/audience",
  settings: "/settings",
} as const;

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];
