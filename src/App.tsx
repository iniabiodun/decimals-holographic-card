import { useMemo } from 'react';
import { Container, Theme } from './settings/types';
import { CardWithImage } from './components/CardWithImage';

let theme: Theme = 'light';
// only use 'centered' container for standalone components, never for full page apps or websites.
let container: Container = 'centered';

function App() {
  function setTheme(theme: Theme) {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  setTheme(theme);

  const generatedComponent = useMemo(() => {
    // THIS IS WHERE THE TOP LEVEL GENRATED COMPONENT WILL BE RETURNED!
    return <CardWithImage />;
  }, []);

  if (container === 'centered') {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center" style={{ backgroundColor: '#2F2C25' }}>
        {generatedComponent}
      </div>
    );
  } else {
    return generatedComponent;
  }
}

export default App;