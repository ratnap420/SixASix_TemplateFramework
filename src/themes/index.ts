import DefaultLayout from "./default/layout/AppLayout";
export const THEMES = { default: { Layout: DefaultLayout } };
export type ThemeKey = keyof typeof THEMES;
