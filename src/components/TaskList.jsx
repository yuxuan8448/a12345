import React from 'react';
import { useTaskContext } from '../context/TaskContext';
import TaskCard from './TaskCard';

export default function TaskList({ onEditTask }) {
  const { state } = useTaskContext();
  const { tasks, searchQuery, filterCategory } = state;

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = filterCategory === 'all' || task.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  if (filteredTasks.length === 0) {
    return (
      <div style={{ textAlign: 'center', marginTop: '60px', color: 'var(--text-muted)' }}>
        <img src="https://api.iconify.design/twemoji:crying-cat.svg" alt="no tasks" width="80" style={{ opacity: 0.6, marginBottom: '16px' }} />
        <h3>沒有找到相關任務哦！</h3>
        <p>點擊右上方「新增任務」來建立一個吧</p>
      </div>
    );
  }

  return (
    <div className="task-grid">
      {filteredTasks.map(task => (
        <TaskCard key={task.id} task={task} onEdit={onEditTask} />
      ))}
    </div>
  );
}
