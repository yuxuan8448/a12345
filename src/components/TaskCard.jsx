import React from 'react';
import { useTaskContext } from '../context/TaskContext';
import { Edit2, Trash2, Calendar as CalIcon } from 'lucide-react';
import { format } from 'date-fns';

export default function TaskCard({ task, onEdit }) {
  const { dispatch } = useTaskContext();

  const handleToggle = () => {
    dispatch({ type: 'TOGGLE_TASK', payload: task.id });
  };

  const handleDelete = () => {
    dispatch({ type: 'DELETE_TASK', payload: task.id });
  };

  const categoryLabels = {
    work: '工作',
    study: '學習',
    personal: '個人'
  };

  return (
    <div className={`task-card hover-float ${task.category} animate-pop ${task.completed ? 'completed' : ''}`}>
      <div className="task-header">
        <div style={{ display: 'flex', alignItems: 'flex-start' }}>
          <input 
            type="checkbox" 
            className="custom-checkbox"
            checked={task.completed}
            onChange={handleToggle}
          />
          <div className="task-title">{task.title}</div>
        </div>
        <div className="actions">
          <button className="icon-btn" onClick={() => onEdit(task)}>
            <Edit2 size={16} />
          </button>
          <button className="icon-btn delete" onClick={handleDelete}>
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      
      {task.description && (
        <div style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '12px', marginLeft: '30px' }}>
          {task.description}
        </div>
      )}

      <div className="task-meta" style={{ marginLeft: '30px' }}>
        {task.date && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <CalIcon size={14} />
            <span>{task.date}</span>
          </div>
        )}
        <div className={`tag ${task.category}`}>
          {categoryLabels[task.category]}
        </div>
      </div>
    </div>
  );
}
