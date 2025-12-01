import { CookieClicker, CatFacts, Users } from './components';

import './App.css';

function App() {
  return (
    <div className='app-container'>
      <h1>Coookies, cats & users</h1>

      <div className='component-container'>
        <CookieClicker />
      </div>

      <div className='component-container'>
        <CatFacts />
      </div>

      <div className='component-container'>
        <Users />
      </div>
    </div>
  );
}

export default App;
