import { Termos } from './pages/Termos';
import { Privacidade } from './pages/Privacidade';
import { EmBreve } from './pages/EmBreve';

const path = window.location.pathname;

function App() {
  if (path === '/termos') return <Termos />;
  if (path === '/privacidade') return <Privacidade />;
  return <EmBreve />;
}

export default App;
