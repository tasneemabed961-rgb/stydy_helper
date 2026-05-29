import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import Subjects from './components/Subjects';
import Chemistry from './components/Chemistry';
import Tips from './components/Tips';
import Schedule from './components/Schedule';
import Todo from './components/Todo';
import MathPage from './components/Math';
import Physics from './components/Physics';
import English from './components/English';
import Programming from './components/Programming';
import Progress from './components/Progress';
import Techniques from './components/Techniques';
import Join from './components/Join';

function App() {
  return (
    <Router>
      <div>
        <nav>    
          <h1>Study Helper</h1>    
          <ul>    
              <li><Link to="/">Home</Link></li>    
              <li><Link to="/tips">Tips</Link></li>    
              <li><Link to="/schedule">Schedule</Link></li>    
              <li><Link to="/todo">To Do List</Link></li>
              <li><Link to="/progress">Progress Bar</Link></li>
              <li><Link to="/techniques">Study Techniques</Link></li>
              <li><Link to="/subjects">Subjects</Link></li>    
          </ul>    
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tips" element={<Tips />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/todo" element={<Todo />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/techniques" element={<Techniques />} />
          <Route path="/subjects" element={<Subjects />} />
          <Route path="/chemistry" element={<Chemistry />} />
          <Route path="/math" element={<MathPage />} />
          <Route path="/physics" element={<Physics />} />
          <Route path="/english" element={<English />} />
          <Route path="/programming" element={<Programming />} />
          <Route path="/join" element={<Join />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;