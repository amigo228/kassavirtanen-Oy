import {
    FETCH_TASKS_SUCCESS,
    CREATE_TASK_OPTIMISTIC,
    CREATE_TASK_SUCCESS,
    CREATE_TASK_FAILURE,
    UPDATE_TASK_OPTIMISTIC,
    UPDATE_TASK_SUCCESS,
    UPDATE_TASK_FAILURE,
    DELETE_TASK_OPTIMISTIC,
    DELETE_TASK_SUCCESS,
    DELETE_TASK_FAILURE,
} from '../actions/taskActions.js'

const initialState = {
    byId: {},
    allIds: [],
    optimistic: {
        pendingCreates: [],
        pendingUpdates: {},
        pendingDeletes: [],
    },
    error: null,
};

export default function tasksReducer(state = initialState, action) {
    switch (action.type) {
        case FETCH_TASKS_SUCCESS: {
            const tasks = action.payload;
            const byId = {};
            const allIds = [];

            tasks.forEach((task) => {
                byId[task.id] = task;
                allIds.push(task.id);
            });

            return {
                ...state,
                byId,
                allIds,
                error: null,
            };
        }

        case CREATE_TASK_OPTIMISTIC: {
            const task = action.payload;
            return {
                ...state,
                byId: { ...state.byId, [task.id]: task },
                allIds: [...state.allIds, task.id],
                optimistic: {
                    ...state.optimistic,
                    pendingCreates: [...state.optimistic.pendingCreates, task.id],
                },
            };
        }

        case CREATE_TASK_SUCCESS: {
            const task = action.payload;
            const pendingCreates = state.optimistic.pendingCreates.filter(
                (id) => id !== task.id
            );
            return {
                ...state,
                byId: { ...state.byId, [task.id]: task },
                allIds: state.allIds.includes(task.id)
                    ? state.allIds
                    : [...state.allIds, task.id],
                optimistic: { ...state.optimistic, pendingCreates },
            };
        }

        case CREATE_TASK_FAILURE: {
            const task = action.payload;
            const { [task.id]: removed, ...restById } = state.byId;
            return {
                ...state,
                byId: restById,
                allIds: state.allIds.filter((id) => id !== task.id),
                optimistic: {
                    ...state.optimistic,
                    pendingCreates: state.optimistic.pendingCreates.filter(
                        (id) => id !== task.id
                    ),
                },
                error: action.payload.error || null,
            };
        }

        case UPDATE_TASK_OPTIMISTIC: {
            const { id, changes } = action.payload;
            return {
                ...state,
                byId: {
                    ...state.byId,
                    [id]: { ...state.byId[id], ...changes },
                },
                optimistic: {
                    ...state.optimistic,
                    pendingUpdates: {
                        ...state.optimistic.pendingUpdates,
                        [id]: { ...state.byId[id] },
                    },
                },
            };
        }

        case UPDATE_TASK_SUCCESS: {
            const task = action.payload;
            const { [task.id]: removed, ...restPending } = state.optimistic.pendingUpdates;
            return {
                ...state,
                byId: { ...state.byId, [task.id]: task },
                optimistic: { ...state.optimistic, pendingUpdates: restPending },
            };
        }

        case UPDATE_TASK_FAILURE: {
            const { id } = action.payload;
            const prev = state.optimistic.pendingUpdates[id];
            if (!prev) return state;
            const { [id]: removed, ...restPending } = state.optimistic.pendingUpdates;
            return {
                ...state,
                byId: { ...state.byId, [id]: prev },
                optimistic: { ...state.optimistic, pendingUpdates: restPending },
                error: action.payload.error || null,
            };
        }

        case DELETE_TASK_OPTIMISTIC: {
            const id = action.payload;
            const { [id]: removed, ...restById } = state.byId;
            return {
                ...state,
                byId: restById,
                allIds: state.allIds.filter((taskId) => taskId !== id),
                optimistic: {
                    ...state.optimistic,
                    pendingDeletes: [...state.optimistic.pendingDeletes, id],
                },
            };
        }

        case DELETE_TASK_SUCCESS: {
            const id = action.payload;
            return {
                ...state,
                optimistic: {
                    ...state.optimistic,
                    pendingDeletes: state.optimistic.pendingDeletes.filter(
                        (taskId) => taskId !== id
                    ),
                },
            };
        }

        case DELETE_TASK_FAILURE: {
            const id = action.payload.id;
            const prev = action.payload.prev;
            return {
                ...state,
                byId: { ...state.byId, [id]: prev },
                allIds: state.allIds.includes(id) ? state.allIds : [...state.allIds, id],
                optimistic: {
                    ...state.optimistic,
                    pendingDeletes: state.optimistic.pendingDeletes.filter(
                        (taskId) => taskId !== id
                    ),
                },
                error: action.payload.error || null,
            };
        }

        default:
            return state;
    }
}
