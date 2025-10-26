import logo from './logo.svg';
import Canvas from './core/canvas';
import Canvas3D from './core/canvas-3d';
import { useState } from 'react';
import Interfaces from './core/interfaces';
import Coordinate from './core/components/coordinate';
import Tools from './core/components/Tools';

function App() {
  const [coordinate, setCoordinate] = useState({x: 0, y:0});
  return (
    <div className="App">
        <Interfaces>
          <Coordinate coordinate={coordinate}/>
          <Tools />
          <Canvas setCoordinate={setCoordinate} className="bg-gray-800 absolute z-0"/>
        </Interfaces>
      </div>
  );
}

export default App;
