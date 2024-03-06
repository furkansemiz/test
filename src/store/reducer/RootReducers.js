import { createStore, combineReducers, applyMiddleware } from 'redux'
import thunk from 'redux-thunk';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persistStore, persistReducer } from 'redux-persist';

import userUsersReducer from '../actionState/PushUsersReducer'
import userLangTypeReducer from '../actionState/PushLangTypeReducer'
import userLangGlobalReducer from '../actionState/PushLangGlobalReducer';
import userDataReducer from '../actionState/PushDataReducer';
import userTokenReducer from '../actionState/PushTokenReducer';
import userOdemePageReducer from '../actionState/PushOdemePageReducer';

const persistOdemePageConfig = {
    key: 'userOdemePageReducer',
    storage: AsyncStorage
}

const persistTokenConfig = {
    key: 'userTokenReducer',
    storage: AsyncStorage
}

const persistDataConfig = {
    key: 'userDataReducer',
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

const rootReducer = combineReducers({
    usersR: persistReducer(persistUsersConfig, userUsersReducer),
    pageOdemeR: persistReducer(persistOdemePageConfig, userOdemePageReducer),
    usersToken: persistReducer(persistTokenConfig, userTokenReducer),
    langT_R: persistReducer(persistLangTypeConfig, userLangTypeReducer),
    langR: persistReducer(persistLangGlobalConfig, userLangGlobalReducer),
    dataR: persistReducer(persistDataConfig, userDataReducer),
})

export const store_ = createStore(rootReducer, applyMiddleware(thunk));
export const persistor = persistStore(store_);