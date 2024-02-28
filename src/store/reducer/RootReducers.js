import { createStore, combineReducers, applyMiddleware } from 'redux'
import thunk from 'redux-thunk';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persistStore, persistReducer } from 'redux-persist';
import userTokenReducer from '../actionState/PushTokenReducer'
import userUsersReducer from '../actionState/PushUsersReducer'
import userLangTypeReducer from '../actionState/PushLangTypeReducer'
import userLangGlobalReducer from '../actionState/PushLangGlobalReducer';
import userRouterReducer from '../actionState/PushRouterReducer';
import userSwipReducer from '../actionState/PushSwipReducer';
import userDataReducer from '../actionState/PushDataReducer';
import userVideoReplaceReducer from '../actionState/PushVideoReplaceReducer';
import userCoordinatsReducer from '../actionState/PushCoordinatsReducer';

const persistVideoReplaceConfig = {
    key: 'userVideoReplaceReducer',
    storage: AsyncStorage
}

const persistCoordinateConfig = {
    key: 'userCoordinatsReducer',
    storage: AsyncStorage
}

const persistDataConfig = {
    key: 'userDataReducer',
    storage: AsyncStorage
}

const persistTokenConfig = {
    key: 'userTokenReducer',
    storage: AsyncStorage
}

const persistUsersConfig = {
    key: 'userUsersReducer',
    storage: AsyncStorage
}

const persistLangTypeConfig = {
    key: 'userLangTypeReducer',
    storage: AsyncStorage
}

const persistLangGlobalConfig = {
    key: 'userLangGlobalReducer',
    storage: AsyncStorage
}

const persistRouterConfig = {
    key: 'userRouterReducer',
    storage: AsyncStorage
}

const persistSwipConfig = {
    key: 'userSwipReducer',
    storage: AsyncStorage
}

const rootReducer = combineReducers({
    coorR: persistReducer(persistCoordinateConfig, userCoordinatsReducer),
    tokenR: persistReducer(persistTokenConfig, userTokenReducer),
    usersR: persistReducer(persistUsersConfig, userUsersReducer),
    langT_R: persistReducer(persistLangTypeConfig, userLangTypeReducer),
    langR: persistReducer(persistLangGlobalConfig, userLangGlobalReducer),
    routerR: persistReducer(persistRouterConfig, userRouterReducer),
    swipPosition: persistReducer(persistSwipConfig, userSwipReducer),
    dataR: persistReducer(persistDataConfig, userDataReducer),
    videoReplaceR: persistReducer(persistVideoReplaceConfig, userVideoReplaceReducer)
})

export const store_ = createStore(rootReducer, applyMiddleware(thunk));
export const persistor = persistStore(store_);