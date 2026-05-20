import React, { useState, useEffect } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { format } from 'date-fns';

export default function TaskForm({ onClose, existingTask }) {
  const { dispatch } = useTaskContext();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'work',
    date: format(new Date(), 'yyyy-MM-dd')
  });

  useEffect(() => {
    if (existingTask) {
      setFormData({
        title: existingTask.title,
        description: existingTask.description || '',
        category: existingTask.category,
        date: existingTask.date || ''
      });
    }
  }, [existingTask]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    if (existingTask) {
      dispatch({ type: 'UPDATE_TASK', payload: { ...formData, id: existingTask.id } });
    } else {
      dispatch({ type: 'ADD_TASK', payload: formData });
    }
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content animate-pop" onClick={e => e.stopPropagation()}>
        <h2 style={{ marginBottom: '24px', color: 'var(--primary-color)' }}>
          {existingTask ? '編輯任務' : '新增小任務'}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>任務名稱 *</label>
            <input 
              type="text" 
              name="title"
              className="form-control"
              value={formData.title}
              onChange={handleChange}
              placeholder="例如：整理房間..."
              required 
              autoFocus
            />
          </div>
          
          <div className="form-group">
            <label>任務描述</label>
            <textarea 
              name="description"
              className="form-control"
              value={formData.description}
              onChange={handleChange}
              placeholder="一些備忘細節..."
              rows="3"
            />
          </div>

          <div style={{ display: 'flex', gap: '20px' }}>
            <div className="form-group" style={{ flex: 1 }}>
              <label>日期</label>
              <input 
                type="date" 
                name="date"
                className="form-control"
                value={formData.date}
                onChange={handleChange}
              />
            </div>
            
            <div className="form-group" style={{ flex: 1 }}>
              <label>分類</label>
              <select 
                name="category"
                className="form-control"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="work">工作</option>
                <option value="study">學習</option>
                <option value="personal">個人</option>
              </select>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>取消</button>
            <button type="submit" className="btn-primary">
              {existingTask ? '儲存變更' : '建立任務'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
