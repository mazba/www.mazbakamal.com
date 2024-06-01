import React from 'react';
import Navigation from "./components/Navigation";
import Header from "./components/Header";
import Stack from "./components/Stack";
import Contact from "./components/Contact";
import IntroLeft from './components/IntroLeft';
import RightPanel from './components/RightPanel';

function App() {
  return (
    <div>
        {/* <Navigation /> */}
        {/* <Header /> */}
        <IntroLeft/>
        <RightPanel/>
    </div>
  );
}

export default App;
