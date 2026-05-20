import React from 'react';
import { useTaskContext } from '../context/TaskContext';
import { Search, Plus } from 'lucide-react';

export default function Navbar({ onOpenForm }) {
  const { state, dispatch } = useTaskContext();

  return (
    <div className="navbar">
      <div className="search-container">
        <Search size={18} color="var(--text-muted)" />
        <input 
          type="text" 
          placeholder="搜尋任務..." 
          value={state.searchQuery}
          onChange={(e) => dispatch({ type: 'SET_SEARCH_QUERY', payload: e.target.value })}
        />
      </div>
      
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <button className="btn-primary" onClick={onOpenForm}>
          <Plus size={20} />
          <span>新增任務</span>
        </button>
        <div className="user-profile">
          <div className="avatar">柚</div>
          <span>小柚</span>
        </div>
      </div>
    </div>
  );
}
