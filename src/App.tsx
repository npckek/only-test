import React from 'react';
import TimelineBlock from './components/TimelineBlock';
import { timeFrames } from './data';

const App: React.FC = () => {
  return (
    <div className="app">
      <div >
        <TimelineBlock frames={timeFrames} />
      </div>
      
    </div>
  );
};

export default App;
