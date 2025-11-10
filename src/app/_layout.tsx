import { Stack } from 'expo-router/stack';
import { DarkTheme, ThemeProvider } from '@react-navigation/native'; 

export default function RootLayout(){
  return (
    <ThemeProvider value={DarkTheme}>
      <Stack />
    </ThemeProvider>
  );
}