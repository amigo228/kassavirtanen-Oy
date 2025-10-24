import React from 'react';

const TaskCard = ({ task, onEdit, onDelete }) => {

  const getPriorityColor = (priority) => {
    const colors = {
      'Low': '#22c55e',
      'Medium': '#f59e0b',
      'High': '#ef4444',
      'Critical': '#dc2626'
    };
    return colors[priority] || '#6b7280';
  };

  const getStatusColor = (status) => {
    const colors = {
      'Todo': '#6b7280',
      'In Progress': '#3b82f6',
      'Review': '#f59e0b',
      'Done': '#22c55e'
    };
    return colors[status] || '#6b7280';
  };

  const isPending = task.isPending;

  return (
      <div className={`task-card ${task.taskType?.toLowerCase()} ${isPending ? 'pending' : ''}`}>
        {isPending && <div className="loading-overlay">Saving...</div>}

        <div className="task-card-header">
          <div className="task-meta">
          <span className="task-type" style={{ backgroundColor: getPriorityColor(task.priority) }}>
            {task.taskType}
          </span>
            <span className="task-status" style={{ color: getStatusColor(task.status) }}>
            {task.status}
          </span>
          </div>
          <div className="task-actions">
            <button onClick={onEdit} disabled={isPending} title="Edit Task">✏️</button>
            <button onClick={onDelete} disabled={isPending} title="Delete Task">🗑️</button>
          </div>
        </div>

        <div className="task-content">
          <h3 className="task-title">{task.title}</h3>

          {task.description && <p className="task-description">
            {task.description.length > 100 ? `${task.description.substring(0, 100)}...` : task.description}
          </p>}

          {/* Dynamic fields by task type */}
          {task.taskType === 'Bug' && (
              <div className="task-bug">
                {task.severity && <div>Severity: {task.severity}</div>}
                {task.stepsToReproduce && <div>Steps: {task.stepsToReproduce}</div>}
              </div>
          )}

          {task.taskType === 'Feature' && (
              <div className="task-feature">
                {task.businessValue && <div>Business Value: {task.businessValue}</div>}
                {task.acceptanceCriteria?.length > 0 && (
                    <div>Acceptance Criteria: {task.acceptanceCriteria.length}</div>
                )}
              </div>
          )}

          {task.taskType === 'Enhancement' && (
              <div className="task-enhancement">
                <div>Current: {task.currentBehavior}</div>
                <div>Proposed: {task.proposedBehavior}</div>
              </div>
          )}

          {task.taskType === 'Research' && (
              <div className="task-research">
                <div>Questions: {task.researchQuestions?.join(', ')}</div>
                <div>Expected Outcomes: {task.expectedOutcomes?.join(', ')}</div>
              </div>
          )}

          {/* Subtasks count */}
          {task.subtasks?.length > 0 && (
              <div className="task-subtasks">
                Subtasks: {task.subtasks.filter(st => st.completed).length}/{task.subtasks.length}
              </div>
          )}
        </div>

        <div className="task-footer">
          <div className="task-assignee">
            {task.assigneeId ? `Assigned to: User ${task.assigneeId}` : 'Unassigned'}
          </div>

          {task.dueDate && (
              <div className={`task-due-date ${new Date(task.dueDate) < new Date() ? 'overdue' : ''}`}>
                Due: {new Date(task.dueDate).toLocaleDateString()}
              </div>
          )}

          <div className="task-priority">
            Priority: <span style={{ color: getPriorityColor(task.priority) }}>{task.priority}</span>
          </div>
        </div>
      </div>
  );
};

export default TaskCard;
