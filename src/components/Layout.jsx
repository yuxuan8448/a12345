import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import TaskList from './TaskList';
import CalendarView from './CalendarView';
import TaskForm from './TaskForm';
import { useTaskContext } from '../context/TaskContext';

export default function Layout() {
  const { state } = useTaskContext();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const handleOpenForm = (task = null) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setEditingTask(null);
    setIsFormOpen(false);
  };

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-wrapper">
        <Navbar onOpenForm={() => handleOpenForm()} />
        <div className="content-area">
          <div className="header-actions">
            <h2>{state.view === 'list' ? '所有任務' : '行事曆視圖'}</h2>
          </div>
          {state.view === 'list' ? (
            <TaskList onEditTask={handleOpenForm} />
          ) : (
            <CalendarView onEditTask={handleOpenForm} />
          )}
        </div>
      </div>
      {isFormOpen && (
        <TaskForm 
          onClose={handleCloseForm} 
          existingTask={editingTask} 
        />
      )}
    </div>
  );
}
