import { call, put, takeLatest, takeEvery } from 'redux-saga/effects';
import {
    FETCH_TASKS_REQUEST,
    fetchTasksSuccess,
    fetchTasksFailure,
    CREATE_TASK_REQUEST,
    createTaskSuccess,
    createTaskFailure,
    UPDATE_TASK_REQUEST,
    updateTaskSuccess,
    updateTaskFailure,
    DELETE_TASK_REQUEST,
    deleteTaskSuccess,
    deleteTaskFailure,
} from '../actions/taskActions';
import { mockApi } from '../../api/mockApi';

// Fetch tasks
function* fetchTasksSaga(action) {
    try {
        const response = yield call(mockApi.fetchTasks, action.payload);
        yield put(fetchTasksSuccess(response.data));
    } catch (error) {
        yield put(fetchTasksFailure(error.message));
    }
}

// Create task
function* createTaskSaga(action) {
    try {
        const response = yield call(mockApi.createTask, action.payload);
        yield put(createTaskSuccess(response.data));
    } catch (error) {
        yield put(createTaskFailure({ ...action.payload, error: error.message }));
    }
}

// Update task
function* updateTaskSaga(action) {
    try {
        const response = yield call(
            mockApi.updateTask,
            action.payload.id,
            action.payload
        );
        yield put(updateTaskSuccess(response.data));
    } catch (error) {
        yield put(updateTaskFailure({ ...action.payload, error: error.message }));
    }
}

// Delete task
function* deleteTaskSaga(action) {
    try {
        const response = yield call(mockApi.deleteTask, action.payload);
        yield put(deleteTaskSuccess(response.data.id));
    } catch (error) {
        yield put(deleteTaskFailure({ id: action.payload, error: error.message }));
    }
}

// Watchers
export default function* tasksSaga() {
    yield takeLatest(FETCH_TASKS_REQUEST, fetchTasksSaga);
    yield takeEvery(CREATE_TASK_REQUEST, createTaskSaga);
    yield takeEvery(UPDATE_TASK_REQUEST, updateTaskSaga);
    yield takeEvery(DELETE_TASK_REQUEST, deleteTaskSaga);
}
