import { Box } from '@mui/material';
import { Header } from './Components/Header';
import Content from './Components/Content/content';
import { MillingProvider } from './Context/MillingContext';

function App() {
  return (
    <MillingProvider>
      <Box>
        <Header />
        <Content />
      </Box>
    </MillingProvider>
  );
}

export default App;
