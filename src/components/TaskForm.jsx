// TaskForm.js
import React, { useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { TASK_TYPES, PRIORITIES, BUG_SEVERITIES } from '../api/mockApi';

const TaskForm = ({
                    isOpen,
                    mode,
                    initialData = null,
                    onSubmit,
                    onClose,
                    users = [],
                    projects = [],
                    loading = false
                  }) => {
  const {
    register,
    handleSubmit,
    watch,
    control,
    reset,
    setValue,
    formState: { errors }
  } = useForm({
    mode: 'onChange',
    defaultValues: initialData || {
      title: '',
      taskType: 'Feature',
      priority: 'Medium',
      projectId: '',
      assigneeId: '',
      description: '',
      dueDate: '',
      subtasks: [],
      acceptanceCriteria: [],
      severity: 'Medium',
      stepsToReproduce: '',
      businessValue: '',
      currentBehavior: '',
      proposedBehavior: '',
      researchQuestions: '',
      expectedOutcomes: ''
    }
  });

  const watchTaskType = watch('taskType');

  const { fields: subtaskFields, append: appendSubtask, remove: removeSubtask } = useFieldArray({
    control,
    name: 'subtasks'
  });

  const { fields: criteriaFields, append: appendCriteria, remove: removeCriteria } = useFieldArray({
    control,
    name: 'acceptanceCriteria'
  });

  // Reset form on open or initialData change
  useEffect(() => {
    if (initialData) {
      reset(initialData);
    } else {
      reset();
    }
  }, [initialData, reset]);

  // Clear dynamic fields when changing task type
  useEffect(() => {
    if (watchTaskType !== 'Bug') {
      setValue('severity', '');
      setValue('stepsToReproduce', '');
    }
    if (watchTaskType !== 'Feature') {
      setValue('acceptanceCriteria', []);
      setValue('businessValue', '');
    }
    if (watchTaskType !== 'Enhancement') {
      setValue('currentBehavior', '');
      setValue('proposedBehavior', '');
    }
    if (watchTaskType !== 'Research') {
      setValue('researchQuestions', '');
      setValue('expectedOutcomes', '');
    }
  }, [watchTaskType, setValue]);

  if (!isOpen) return null;

  const renderDynamicFields = () => {
    switch (watchTaskType) {
      case 'Bug':
        return (
            <>
              <div className="form-group">
                <label>Severity *</label>
                <select {...register('severity', { required: true })}>
                  <option value="">Select severity</option>
                  {BUG_SEVERITIES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                {errors.severity && <span className="error">Required</span>}
              </div>
              <div className="form-group">
                <label>Steps to Reproduce</label>
                <textarea {...register('stepsToReproduce')} />
              </div>
            </>
        );
      case 'Feature':
        return (
            <>
              <div className="form-group">
                <label>Acceptance Criteria</label>
                {criteriaFields.map((field, index) => (
                    <div key={field.id} className="field-array-item">
                      <input {...register(`acceptanceCriteria.${index}.text`)} placeholder="Criteria" />
                      <button type="button" onClick={() => removeCriteria(index)}>Remove</button>
                    </div>
                ))}
                <button type="button" onClick={() => appendCriteria({ text: '' })}>Add Criteria</button>
              </div>
              <div className="form-group">
                <label>Business Value</label>
                <input {...register('businessValue')} />
              </div>
            </>
        );
      case 'Enhancement':
        return (
            <>
              <div className="form-group">
                <label>Current Behavior</label>
                <input {...register('currentBehavior')} />
              </div>
              <div className="form-group">
                <label>Proposed Behavior</label>
                <input {...register('proposedBehavior')} />
              </div>
            </>
        );
      case 'Research':
        return (
            <>
              <div className="form-group">
                <label>Research Questions</label>
                <input {...register('researchQuestions')} />
              </div>
              <div className="form-group">
                <label>Expected Outcomes</label>
                <input {...register('expectedOutcomes')} />
              </div>
            </>
        );
      default:
        return null;
    }
  };

  return (
      <div className="task-form-overlay">
        <div className="task-form">
          <div className="task-form-header">
            <h2>{mode === 'create' ? 'Create New Task' : 'Edit Task'}</h2>
            <button onClick={onClose}>×</button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="form-group">
              <label>Title *</label>
              <input {...register('title', { required: true })} />
              {errors.title && <span className="error">Required</span>}
            </div>

            <div className="form-group">
              <label>Task Type *</label>
              <select {...register('taskType', { required: true })}>
                {TASK_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label>Priority *</label>
              <select {...register('priority', { required: true })}>
                {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label>Project</label>
              <select {...register('projectId')}>
                <option value="">Select Project</option>
                {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label>Assignee</label>
              <select {...register('assigneeId')}>
                <option value="">Select Assignee</option>
                {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea {...register('description')} />
            </div>

            <div className="form-group">
              <label>Due Date</label>
              <input type="date" {...register('dueDate')} />
            </div>

            {renderDynamicFields()}

            <div className="form-group">
              <label>Subtasks</label>
              {subtaskFields.map((field, index) => (
                  <div key={field.id} className="field-array-item">
                    <input {...register(`subtasks.${index}.title`)} placeholder="Subtask title" />
                    <button type="button" onClick={() => removeSubtask(index)}>Remove</button>
                  </div>
              ))}
              <button type="button" onClick={() => appendSubtask({ title: '', completed: false })}>
                Add Subtask
              </button>
            </div>

            <div className="form-actions">
              <button type="button" onClick={onClose}>Cancel</button>
              <button type="submit" disabled={loading}>
                {loading ? 'Saving...' : mode === 'create' ? 'Create Task' : 'Update Task'}
              </button>
            </div>
          </form>
        </div>
      </div>
  );
};

export default TaskForm;
