// Task action creators
// TODO: Implement action creators for task management

// Action Types
export const FETCH_TASKS_REQUEST = 'FETCH_TASKS_REQUEST';
export const FETCH_TASKS_SUCCESS = 'FETCH_TASKS_SUCCESS';
export const FETCH_TASKS_FAILURE = 'FETCH_TASKS_FAILURE';

export const fetchTasksRequest = (filters) => {
    return {type: FETCH_TASKS_REQUEST, payload: filters}
}

export const fetchTasksSuccess = (tasks) => {
    return {type: FETCH_TASKS_SUCCESS, payload: tasks}
}

export const fetchTasksFailure = (err) => {
    return {type: FETCH_TASKS_FAILURE, payload: err}
}

export const CREATE_TASK_REQUEST = 'CREATE_TASK_REQUEST';
export const CREATE_TASK_SUCCESS = 'CREATE_TASK_SUCCESS';
export const CREATE_TASK_FAILURE = 'CREATE_TASK_FAILURE';
export const CREATE_TASK_OPTIMISTIC = 'CREATE_TASK_OPTIMISTIC';

export const createTaskRequest = (data) => {
    return {type: CREATE_TASK_REQUEST, payload: data}
}

export const createTaskSuccess = (task) => {
    return {type: CREATE_TASK_SUCCESS, payload: task}
}

export const createTaskFailure = (err) => {
    return {type: CREATE_TASK_FAILURE, payload: err}
}

export const createTaskOptimistic = (data) => {
    return {type: CREATE_TASK_OPTIMISTIC, payload: data}
}

export const UPDATE_TASK_REQUEST = 'UPDATE_TASK_REQUEST';
export const UPDATE_TASK_SUCCESS = 'UPDATE_TASK_SUCCESS';
export const UPDATE_TASK_FAILURE = 'UPDATE_TASK_FAILURE';
export const UPDATE_TASK_OPTIMISTIC = 'UPDATE_TASK_OPTIMISTIC';

export const updateTaskRequest = (data) => {
    return {type: UPDATE_TASK_REQUEST, payload: data}
}

export const updateTaskSuccess = (task) => {
    return {type: UPDATE_TASK_SUCCESS, payload: task}
}

export const updateTaskFailure = (err) => {
    return {type: UPDATE_TASK_FAILURE, payload: err}
}

export const updateTaskOptimistic = (data) => {
    return {type: UPDATE_TASK_OPTIMISTIC, payload: data}
}

export const DELETE_TASK_REQUEST = 'DELETE_TASK_REQUEST';
export const DELETE_TASK_SUCCESS = 'DELETE_TASK_SUCCESS';
export const DELETE_TASK_FAILURE = 'DELETE_TASK_FAILURE';
export const DELETE_TASK_OPTIMISTIC = 'DELETE_TASK_OPTIMISTIC';

export const deleteTaskRequest = (taskId) => {
    return {type: DELETE_TASK_REQUEST, payload: taskId}
}

export const deleteTaskSuccess = (taskId) => {
    return {type: DELETE_TASK_SUCCESS, payload: taskId}
}

export const deleteTaskFailure = (err) => {
    return {type: DELETE_TASK_FAILURE, payload: err}
}

export const deleteTaskOptimistic = (taskId) => {
    return {type: DELETE_TASK_OPTIMISTIC, payload: taskId}
}


// TODO: Implement action creators
// Requirements:
// 1. Fetch tasks with optional filters
// 2. Create task with optimistic updates
// 3. Update task with optimistic updates
// 4. Delete task with optimistic updates
// 5. Handle success/failure cases

// TODO: Create action creators for each operation (request/success/failure)
// TODO: Add optimistic update actions for create/update/delete