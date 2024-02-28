
import React from 'react';
import { store_, persistor } from './src/store/reducer/RootReducers'
import { Provider } from 'react-redux'
import { PersistGate } from "redux-persist/integration/react";
import AppBase from "./src/base/Index";
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider as PaperProvider } from 'react-native-paper';

const Stack = createStackNavigator()

const App = () => <>
    {/* <PaperProvider settings={{ rippleEffectEnabled: false }}> */}
        <Provider store={store_}>
            <PersistGate persistor={persistor}>
                <NavigationContainer independent={true}>
                    <Stack.Navigator screenOptions={{ headerShown: false }}>
                        <Stack.Screen name="BaseApp" component={AppBase} />
                    </Stack.Navigator>
                </NavigationContainer>

            </PersistGate>
        </Provider>
    {/* </PaperProvider> */}
</>

export default App