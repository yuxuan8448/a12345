import React from 'react';
import { useTaskContext } from '../context/TaskContext';
import { format, startOfWeek, addDays, startOfMonth, endOfMonth, endOfWeek, isSameMonth, isSameDay } from 'date-fns';

export default function CalendarView({ onEditTask }) {
  const { state } = useTaskContext();
  const currentDate = new Date();

  // Generate calendar grid
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const dateFormat = "d";
  const rows = [];

  let days = [];
  let day = startDate;
  let formattedDate = "";

  // Day headers
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  while (day <= endDate) {
    for (let i = 0; i < 7; i++) {
      formattedDate = format(day, dateFormat);
      const cloneDay = day;
      
      const dayTasks = state.tasks.filter(task => task.date === format(cloneDay, 'yyyy-MM-dd'));

      days.push(
        <div 
          className={`calendar-cell ${!isSameMonth(day, monthStart) ? 'disabled' : ''} ${isSameDay(day, currentDate) ? 'today' : ''}`}
          key={day}
        >
          <div className="calendar-date" style={{ color: !isSameMonth(day, monthStart) ? '#ccc' : 'inherit' }}>
            {formattedDate}
          </div>
          <div className="calendar-tasks">
            {dayTasks.map(task => (
              <div 
                key={task.id} 
                className={`calendar-task ${task.category}`} 
                onClick={() => onEditTask(task)}
                title={task.title}
                style={{ opacity: task.completed ? 0.6 : 1, textDecoration: task.completed ? 'line-through' : 'none' }}
              >
                {task.title}
              </div>
            ))}
          </div>
        </div>
      );
      day = addDays(day, 1);
    }
    rows.push(
      <React.Fragment key={day}>
        {days}
      </React.Fragment>
    );
    days = [];
  }

  return (
    <div>
      <h3 style={{ marginBottom: '20px', color: 'var(--primary-color)' }}>
        {format(currentDate, 'yyyy 年 MM 月')}
      </h3>
      <div className="calendar-grid">
        {weekDays.map(d => (
          <div key={d} className="calendar-day-header">{d}</div>
        ))}
        {rows}
      </div>
    </div>
  );
}
