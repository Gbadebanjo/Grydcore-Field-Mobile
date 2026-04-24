import { useColorScheme as useNativeColorScheme } from 'react-native';
import { Colors } from '@/theme';

export function useColorScheme() {
  const scheme = useNativeColorScheme() ?? 'dark';
  const isDark = scheme === 'dark';
  const theme = isDark ? Colors.dark : Colors.light;
  return { isDark, scheme, theme };
}
