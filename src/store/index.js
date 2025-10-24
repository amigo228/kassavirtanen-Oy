import { createStore, applyMiddleware, combineReducers, compose } from 'redux';
import createSagaMiddleware from 'redux-saga';
import { createLogger } from 'redux-logger';
import tasksReducer from './reducers/taskReducer';
import uiReducer from './reducers/uiReducer';
import tasksSaga from './sagas/taskSagas';

const rootReducer = combineReducers({
    entities: combineReducers({
        tasks: tasksReducer,
    }),
    ui: uiReducer,
});

const sagaMiddleware = createSagaMiddleware();

const logger = createLogger({
    collapsed: true,
    diff: true,
    duration: true,
    timestamp: true,
    level: 'info',
    logErrors: true,
    predicate: () => process.env.NODE_ENV === 'development',
});

const composeEnhancers =
    typeof window !== 'undefined' && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
        ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__({
            trace: true,
            traceLimit: 25,
        })
        : compose;

const store = createStore(
    rootReducer,
    composeEnhancers(applyMiddleware(sagaMiddleware, logger))
);

sagaMiddleware.run(tasksSaga);

export default store;
