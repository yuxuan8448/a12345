import React from 'react';
import { useTaskContext } from '../context/TaskContext';
import { CheckSquare, Calendar, Briefcase, BookOpen, User, Star } from 'lucide-react';

export default function Sidebar() {
  const { state, dispatch } = useTaskContext();

  const handleFilter = (category) => {
    dispatch({ type: 'SET_FILTER_CATEGORY', payload: category });
    dispatch({ type: 'SET_VIEW', payload: 'list' });
  };

  const handleView = (view) => {
    dispatch({ type: 'SET_VIEW', payload: view });
  };

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <Star color="var(--primary-color)" fill="var(--primary-color)" />
        <span>我的小計畫</span>
      </div>
      
      <div className="sidebar-menu">
        <button 
          className={`sidebar-item ${state.view === 'list' && state.filterCategory === 'all' ? 'active' : ''}`}
          onClick={() => handleFilter('all')}
        >
          <CheckSquare size={20} />
          <span>所有任務</span>
        </button>
        <button 
          className={`sidebar-item ${state.view === 'calendar' ? 'active' : ''}`}
          onClick={() => handleView('calendar')}
        >
          <Calendar size={20} />
          <span>行事曆</span>
        </button>

        <div style={{ margin: '20px 0 8px 12px', fontSize: '12px', fontWeight: 'bold', color: '#ccc' }}>專案分類</div>
        
        <button 
          className={`sidebar-item ${state.filterCategory === 'work' && state.view === 'list' ? 'active' : ''}`}
          onClick={() => handleFilter('work')}
        >
          <Briefcase size={20} />
          <span>工作</span>
        </button>
        <button 
          className={`sidebar-item ${state.filterCategory === 'study' && state.view === 'list' ? 'active' : ''}`}
          onClick={() => handleFilter('study')}
        >
          <BookOpen size={20} />
          <span>學習</span>
        </button>
        <button 
          className={`sidebar-item ${state.filterCategory === 'personal' && state.view === 'list' ? 'active' : ''}`}
          onClick={() => handleFilter('personal')}
        >
          <User size={20} />
          <span>個人</span>
        </button>
      </div>
    </div>
  );
}
