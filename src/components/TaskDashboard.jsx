import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import FilterBar from './FilterBar';
import {
    fetchTasksRequest,
    createTaskRequest,
    updateTaskRequest,
    deleteTaskRequest,
} from '../store/actions/taskActions';
import {    openTaskForm,
    closeTaskForm,
    setFilters } from '../store/actions/uiActions';

const TaskDashboard = () => {
    const dispatch = useDispatch();

    const tasks = useSelector(
        state => state.entities?.tasks?.byId ? Object.values(state.entities.tasks.byId) : []
    );
    const taskForm = useSelector(state => state.ui?.taskForm || {});
    const loading = useSelector(state => state.ui?.loading || {});
    const errors = useSelector(state => state.ui?.errors || {});
    const filters = useSelector(state => state.ui?.filters || {});

    // Загрузка задач при монтировании
    useEffect(() => {
        dispatch(fetchTasksRequest(filters));
    }, [dispatch, filters]);

    const handleCreateTask = () => {
        dispatch(openTaskForm('create', null));
    };

    const handleEditTask = (taskId) => {
        dispatch(openTaskForm('edit', taskId));
    };

    const handleDeleteTask = (taskId) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            dispatch(deleteTaskRequest(taskId));
        }
    };

    const handleFormSubmit = (formData) => {
        if (taskForm.mode === 'create') {
            dispatch(createTaskRequest(formData));
        } else if (taskForm.mode === 'edit') {
            dispatch(updateTaskRequest({ ...formData, id: taskForm.taskId }));
        }
    };

    const handleFormClose = () => {
        dispatch(closeTaskForm());
    };

    const handleFiltersChange = (newFilters) => {
        dispatch(setFilters(newFilters));
    };

    return (
        <div className="task-dashboard">
            <header className="dashboard-header">
                <h1>Task Management Dashboard</h1>
                <button className="create-task-btn" onClick={handleCreateTask}>
                    + Create Task
                </button>
            </header>

            {errors.tasks && <div className="error-banner">Error: {errors.tasks}</div>}

            <FilterBar
                filters={filters}
                onFiltersChange={handleFiltersChange}
            />

            <TaskList
                tasks={tasks}
                loading={loading.tasks}
                onEditTask={handleEditTask}
                onDeleteTask={handleDeleteTask}
            />

            <TaskForm
                isOpen={taskForm.isOpen}
                mode={taskForm.mode}
                initialData={taskForm.taskId ? tasks.find(t => t.id === taskForm.taskId) : undefined}
                onSubmit={handleFormSubmit}
                onClose={handleFormClose}
                loading={loading.tasks}
            />
        </div>
    );
};

export default TaskDashboard;
