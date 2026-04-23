import React, { createContext, useContext, useState } from 'react';
import { DARK, LIGHT, Theme } from './colors';


interface ThemeContextType {
  isDark: boolean;
  theme: Theme;
  toggleTheme: () => void;
}


const ThemeContext = createContext<ThemeContextType>({
  isDark: true,
  theme: DARK,
  toggleTheme: () => {},
});

interface Props {
  children: React.ReactNode; 
}

export const ThemeProvider = ({ children }: Props) => {
  const [isDark, setIsDark] = useState<boolean>(true);

  return (
    <ThemeContext.Provider
      value={{
        isDark,
        theme: isDark ? DARK : LIGHT,
        toggleTheme: () => setIsDark(prev => !prev),
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => useContext(ThemeContext);