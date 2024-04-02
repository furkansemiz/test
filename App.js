import React from 'react';
import { store_, persistor } from './src/store/reducer/RootReducers'
import { Provider } from 'react-redux'
import { PersistGate } from "redux-persist/integration/react";
import AppBase from "./src/base/Index";
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaView, StatusBar } from 'react-native';
import { PaperProvider } from 'react-native-paper';

const App = () => <>
        <PaperProvider settings={{ rippleEffectEnabled: true }}>
            <Provider store={store_}>
                <PersistGate persistor={persistor}>
                    <NavigationContainer independent={true}>
                        <SafeAreaView style={{ flex: 1 }}>
                            <StatusBar barStyle={'default'}></StatusBar>
                            <AppBase />
                        </SafeAreaView>
                    </NavigationContainer>
                </PersistGate>
            </Provider>
        </PaperProvider>
</>

export default App