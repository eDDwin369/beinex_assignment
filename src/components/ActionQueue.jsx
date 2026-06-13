import React, { useState } from 'react';
import * as Icons from 'lucide-react';

export const ActionQueue = ({ items }) => {
  const [queue, setQueue] = useState(items);
  const [completedTask, setCompletedTask] = useState(null);

  const handleReview = (id, taskName, name) => {
    setQueue((prev) => prev.filter((item) => item.id !== id));
    setCompletedTask(`${taskName} for ${name}`);
    setTimeout(() => {
      setCompletedTask(null);
    }, 3000);
  };

  return (
    <div className="action-queue-card">
      <div className="action-queue-header">
        <h3>Action Queue</h3>
        <span className="queue-badge">{queue.length} pending</span>
      </div>

      {completedTask && (
        <div className="toast-notification animate-fade-in" style={{ position: 'absolute', right: 16, bottom: 16, zIndex: 100 }}>
          <Icons.CheckCircle size={16} color="#10b981" />
          <span>Completed: {completedTask}</span>
        </div>
      )}

      <div className="action-queue-list">
        {queue.length > 0 ? (
          queue.map((item) => (
            <div key={item.id} className="action-queue-item animate-fade-in">
              <div className="item-meta">
                <span
                  className="status-dot"
                  style={{ backgroundColor: item.badgeColor }}
                />
                <div className="item-text-group">
                  <div className="item-title">{item.type}</div>
                  <div className="item-subtitle">{item.target}</div>
                  <div className="item-time">{item.time}</div>
                </div>
              </div>
              <button
                onClick={() => handleReview(item.id, item.type, item.target)}
                className="review-action-btn"
              >
                Review
              </button>
            </div>
          ))
        ) : (
          <div className="queue-empty-state">
            <Icons.CheckCircle size={32} color="#10b981" style={{ marginBottom: '8px' }} />
            <p>All caught up!</p>
            <span>No pending actions in your queue.</span>
          </div>
        )}
      </div>
    </div>
  );
};
