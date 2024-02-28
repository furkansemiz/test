
import React, { useEffect, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { CardStyleInterpolators, createStackNavigator } from '@react-navigation/stack';
import { NativeModules, View, Text,Image, AppState } from 'react-native';
import { defauldLang } from '../staticData/StaticVariableMethod';
import { ActionsReducer_ } from '../store/actionState/ActionsReducer';
import { lang_ } from '../staticData/tr';
import { langEn } from '../staticData/en';
import Dravers from "../dravers/Index";

const Stack = createStackNavigator()

function App({ navigation }) {

    const [splashStatus, setSplashStatus] = useState([{ id: 0, status: false }, { id: 1, status: false }])

    const { langT_R } = useSelector(state => state.langT_R);

    const dispatch = useDispatch()

    useEffect(() => {

        const unsubscribeFocus = navigation.addListener('focus', () => {

            langSettings()

            const handleAppStateChange = (nextAppState) => {
                if (nextAppState === 'background') {
                    console.log('Uygulama arka plana alındı');
                } else if (nextAppState === 'active') {
                    console.log('Uygulama ön plana çıkarıldı');
                }
            };

            const subscription = AppState.addEventListener('change', handleAppStateChange);
            return () => { subscription() }
        })

        const unsubscribeBlur = navigation.addListener('blur', () => { KeepAwake.deactivate(); });

        return () => {
            unsubscribeFocus();
            unsubscribeBlur();
        };

    }, [navigation])

    async function langSettings() {

        var locale = ""

        locale = NativeModules.I18nManager.localeIdentifier

        let targetOptionLang = langT_R === defauldLang.defauld ? locale.toString().substring(0, 3) : targetOptionLang = langT_R

        switch (targetOptionLang.replace("-", "_")) {
            case defauldLang.tr:
                dispatch(ActionsReducer_.set_lang_type(defauldLang.tr))
                dispatch(ActionsReducer_.set_lang_global(lang_))
                break
            case defauldLang.eng:
                dispatch(ActionsReducer_.set_lang_type(defauldLang.eng))
                dispatch(ActionsReducer_.set_lang_global(langEn))
                break
        }

        itemStatusUpdate(0, true)

        setTimeout(() => { itemStatusUpdate(0, false) }, 3000);

    }

    function itemStatusUpdate(index, param) {
        setSplashStatus(prevState => prevState.filter(item => {
            if (item.id === index) {
                item.status = param
            }
            return item
        }))
    }

    return <>
        <View style={{ width: '100%', height: '100%' }}>

            {
                !splashStatus[0]["status"] && <Stack.Navigator screenOptions={{ headerShown: false, cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS }}>
                    <Stack.Screen name="Dravers" options={{ headerStyle: {} }} component={Dravers} />
                </Stack.Navigator>
            }

            {
                splashStatus[0]["status"] &&
                <View style={{ width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
                    <View style={{ width: '100%', height: '100%', borderRadius: 5, backgroundColor: 'white', overflow: 'hidden', justifyContent: 'center', alignItems: 'center' }}>
                        {/* <Image style={{ width: '100%', height: '100%' }} resizeMode='cover' source={require('../images/logo.png')} /> */}
                    </View>
                </View>
            }

        </View>


    </>
}

export default App

