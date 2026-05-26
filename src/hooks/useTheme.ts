import { useTheme as useThemeFromProvider } from '@/providers/ThemeProvider';
export function useTheme() { return useThemeFromProvider(); }
