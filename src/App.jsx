import React from 'react';
import Topbar      from './components/Topbar/Topbar';
import Banner      from './components/Banner/Banner';
import Story       from './components/Story/Story';
import Albums      from './components/Albums/Albums';
import Moments     from './components/Moments/Moments';
import Honours     from './components/Honours/Honours';
import Connect     from './components/Connect/Connect';
import PageFooter  from './components/PageFooter/PageFooter';

function App() {
  return (
    <div>
      <Topbar />
      <main>
        <Banner />
        <Story />
        <Albums />
        <Moments />
        <Honours />
        <Connect />
      </main>
      <PageFooter />
    </div>
  );
}

export default App;
