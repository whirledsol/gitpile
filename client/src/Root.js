
import App from './App';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './util/theme';
import { ThemeProvider } from '@mui/material/styles';

export default function Root() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  );
}
