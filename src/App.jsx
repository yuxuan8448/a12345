import React from 'react';
import Layout from './components/Layout';
import { TaskProvider } from './context/TaskContext';
import './App.css';

function App() {
  return (
    <TaskProvider>
      <Layout />
    </TaskProvider>
  );
}

export default App;
