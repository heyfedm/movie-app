import { BrowserRouter } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';


function App() {
  return (
    <BrowserRouter>
      <Navbar watchlistCount={0} />
      {}
    </BrowserRouter>
  );
}

export default App