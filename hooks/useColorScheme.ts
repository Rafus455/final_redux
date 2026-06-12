import { useColorScheme as useRNColorScheme } from 'react-native';

// L'app est en thème sombre fixe, mais ce hook permet d'évoluer facilement
export function useColorScheme(): 'light' | 'dark' {
  const scheme = useRNColorScheme();
  return scheme === 'light' ? 'light' : 'dark';
}
