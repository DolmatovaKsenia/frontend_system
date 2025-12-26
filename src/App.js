import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import Sidebar from './components/layout/SideBar';
import Process from './components/process/Process';
import ProcessDetails from './components/process/ProcessDetails';
import ConfigCreation from './components/configuration/ConfigCreation';
import Main from './components/main_page/Main'

export default function App() {
  return (
    <Router>
      <div className="App">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/processes" element={<Process />} />
            <Route path="/processes/:processId" element={<ProcessDetails />} />
            <Route path="/config" element={<ConfigCreation />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}