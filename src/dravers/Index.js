import React, { useEffect, useState } from 'react';
import { StyleSheet, View, TouchableOpacity, Image, ScrollView, TouchableWithoutFeedback, Animated, LayoutAnimation, Text, SafeAreaView, Alert, NativeModules, Linking, Dimensions } from 'react-native';

import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';

import Firmalar from './Firmalar';
import Kullanicilar from './Kullanicilar';
import MasrafDep from './MasrafDep';
import MasrafMer from './MasrafMer';
import OdemeListesi from './OdemeListesi';
import Santiyeler from './Santiyeler';

import { useDispatch, useSelector } from 'react-redux';
import { btnBg, colors_ } from '../staticData/ColorStyle';
import { defauldLang } from '../staticData/StaticVariableMethod';
import { ActionsReducer_ } from '../store/actionState/ActionsReducer';
import { lang_ } from '../staticData/tr';
import { langEn } from '../staticData/en';
import CheckBox from '@react-native-community/checkbox';
import { drawerLabel, drawerName } from '../staticData/tablesModel';
import { imageexit, imagefirma, imagekullanici, imagelogo, imagemdep, imagemmas, imageodeme, imagesantiye } from '../staticData/ImagePath';

function App({ navigation }) {

  const dispatch = useDispatch()

  const { langR } = useSelector(state => state.langR);
  const { langT_R } = useSelector(state => state.langT_R);
  const Drawer = createDrawerNavigator();

  const [activeIndex, setActiveIndex] = useState(null);

  const handleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const showConfirmDialog = (props) => {
    return Alert.alert(
      langR.PopupExitInfoA,
      langR.PopupExitInfoB,
      [
        {
          text: langR.PopupExitBtnA,
          onPress: () => {
            dispatch(ActionsReducer_.set_users_clear())
            props.navigation.navigate('Login')
          },
        },
        {
          text: langR.PopupExitBtnB,
        },
      ]
    );
  };

  function getcheckstatus() {
    var locale = NativeModules.I18nManager.localeIdentifier
    let targetOptionLang = langT_R === defauldLang.defauld ? locale.toString().substring(0, 3) : targetOptionLang = langT_R
    return targetOptionLang.replace("-", "_") === defauldLang.tr ? 0 : 1
  }

  function getlang() {

    var locale = NativeModules.I18nManager.localeIdentifier

    let targetOptionLang = langT_R === defauldLang.defauld ? locale.toString().substring(0, 3) : targetOptionLang = langT_R

    switch (targetOptionLang.replace("-", "_")) {
      case defauldLang.tr:
        return <>
          <Text style={{ width: '50%', textAlign: 'left', color: btnBg.white, fontSize: 14 }}>Türkçe</Text>
        </>

      case defauldLang.eng:
        return <>
          <Text style={{ width: '50%', textAlign: 'left', color: btnBg.white, fontSize: 14 }}>English</Text>
        </>
    }
  }

  function language() {
    return (
      <Collapse style={{ width: '100%' }} >
        <CollapseHeader style={[]}>

          <View style={{ width: '100%', height: 40, paddingLeft: 5, flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' }}>

            {/* <Image source={require('../images/langlogo.png')} resizeMode='stretch' style={{ tintColor: btnBg.white, width: 30, height: 30 }} ></Image> */}

            {
              getlang()
            }

          </View>

        </CollapseHeader>

        <CollapseBody style={{ alignItems: 'center' }}>

          <TouchableOpacity style={[styles.collepseBody, {}]} onPress={() => {
            dispatch(ActionsReducer_.set_lang_type(defauldLang.tr))
            dispatch(ActionsReducer_.set_lang_global(lang_))
          }}>

            {getcheckstatus() === 0 && <CheckBox boxType='square' tintColors={{ true: 'white', false: 'black' }} disabled={false} value={true} />}

            <Text style={{ left: getcheckstatus() === 1 ? 25 : 5, width: '90%', textAlign: 'left', color: btnBg.white, fontSize: 14 }}>Türkçe</Text>

          </TouchableOpacity>

          <TouchableOpacity style={[styles.collepseBody, {}]} onPress={() => {
            dispatch(ActionsReducer_.set_lang_type(defauldLang.eng))
            dispatch(ActionsReducer_.set_lang_global(langEn))
          }}>

            {getcheckstatus() === 1 && <CheckBox tintColors={{ true: 'white', false: 'black' }} disabled={false} value={true} />}

            <Text style={{ left: getcheckstatus() === 0 ? 25 : 5, width: '90%', textAlign: 'left', color: btnBg.white, fontSize: 14 }}>English</Text>
          </TouchableOpacity>

        </CollapseBody>
      </Collapse>
    )
  }

  useEffect(() => {

    const addListener = navigation.addListener('focus', (e) => { console.log("set focus..."); });

    return () => { addListener() };

  }, [navigation])

  function getmenu(props) {

    const menuData = [
      {
        menuLabel: "Anasayfa",
        options: <>
          <View>
            <TouchableOpacity onPress={() => { alert("o1") }}>
              <Text>Test click</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { alert("o2") }}>
              <Text>Test click</Text>
            </TouchableOpacity>
          </View>
        </>
      },
      {
        menuLabel: "Diğer",
        options: <>
          <View>
            <TouchableOpacity onPress={() => { props.navigation.navigate("Dashboard") }}>
              <Text>Test click</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { props.navigation.navigate("Dashboardnew") }}>
              <Text>Test click</Text>
            </TouchableOpacity>
          </View>
        </>
      }
    ];

    return <>
      {menuData.map((item, index) => (
        <View style={{ padding: 3 }} key={index}>
          <TouchableOpacity style={{ ...styles.questiontouch, backgroundColor: activeIndex === index ? colors_.color_label_silver : colors_.color_white }} onPress={() => handleAccordion(index)}>
            <View style={{ flexDirection: 'row', width: '100%' }}>
              <View style={{ width: '90%', padding: 5 }}>
                {
                  <Text style={{ color: activeIndex === index ? colors_.color_white : colors_.color_black, width: '100%', textAlign: 'left' }}>{item.menuLabel}</Text>
                }
              </View>
              <View style={{ width: '10%' }}>
              </View>
            </View>
          </TouchableOpacity>
          {
            activeIndex === index && item.options
          }
        </View>
      ))}
    </>
  }

  function menuElements(img, label, onClick_) {
    return <>
      <TouchableOpacity style={{ flexDirection: 'row', width: '100%', height: 40, justifyContent: 'flex-start', alignItems: 'center', marginBottom: 5 }} onPress={() => { onClick_() }}>
        <View style={{ marginLeft: 20, marginRight: 10 }}>{img}</View>
        <Text>{label}</Text>
      </TouchableOpacity>
    </>
  }

  function CustomDrawerContent(props) {
    return <>
      <ScrollView nestedScrollEnabled={true} scrollIndicatorInsets={{ right: 1 }} style={{ width: '100%' }}>

        <View style={{ width: '100%', height: 100, marginTop: 20, marginBottom: 20, }}>
          {imagelogo()}
          <View style={{ opacity:0.3, borderWidth: 0.2, marginTop: 15 }}></View>
        </View>

        {menuElements(imageodeme(), drawerLabel.OdemeListesi, () => props.navigation.navigate(drawerName.OdemeListesi))}
        {menuElements(imagekullanici(), drawerLabel.Kullanicilar, () => props.navigation.navigate(drawerName.Kullanicilar))}
        {menuElements(imagefirma(), drawerLabel.Firmalar, () => props.navigation.navigate(drawerName.Firmalar))}
        {menuElements(imagesantiye(), drawerLabel.Santiyeler, () => props.navigation.navigate(drawerName.Santiyeler))}
        {menuElements(imagemdep(), drawerLabel.MasrafDep, () => props.navigation.navigate(drawerName.MasrafDep))}
        {menuElements(imagemmas(), drawerLabel.MasrafMer, () => props.navigation.navigate(drawerName.MasrafMer))}
        {menuElements(imageexit(), drawerLabel.Exit, () => alert("exit..."))}

      </ScrollView>
    </>
  }

  return <>
    <SafeAreaView style={{ width: '100%', height: '100%' }}>
      <View style={{ width: '100%', height: '100%' }}>
        <NavigationContainer independent={true}>

          <Drawer.Navigator initialRouteName='Dashboard'

            drawerContent={props => <CustomDrawerContent {...props} />} screenOptions={{
              drawerPosition: 'left',

              headerShown: false,
              drawerInactiveTintColor: 'white',
              drawerItemStyle: { borderRadius: 5, left: -5, width: '95%', justifyContent: 'center' }
            }}>

            <Drawer.Screen name={drawerName.OdemeListesi} component={OdemeListesi} />
            <Drawer.Screen name={drawerName.Firmalar} component={Firmalar} />
            <Drawer.Screen name={drawerName.Kullanicilar} component={Kullanicilar} />
            <Drawer.Screen name={drawerName.MasrafDep} component={MasrafDep} />
            <Drawer.Screen name={drawerName.MasrafMer} component={MasrafMer} />
            <Drawer.Screen name={drawerName.Santiyeler} component={Santiyeler} />

          </Drawer.Navigator>
        </NavigationContainer>
      </View>
    </SafeAreaView>
  </>
}

const styles = StyleSheet.create({
  cardbody: { width: '100%', height: '100%' },
  cardShadow: { width: '100%', overflow: 'hidden', borderRadius: 5, justifyContent: 'center', alignItems: 'center', borderColor: 'red', backgroundColor: '#fff', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 1, elevation: 10 },
  questiontouch: { width: '100%', borderWidth: 1, borderColor: colors_.color_theme, borderRadius: 5, paddingTop: 5, paddingBottom: 5, paddingLeft: 5, justifyContent: 'space-between' },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    padding: 20,
    backgroundColor: 'lightblue',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  menu: {
    marginTop: 2,
  },
});

export default App

