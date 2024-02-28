import React, { useEffect, useState } from 'react';
import { StyleSheet, View, TouchableOpacity, ScrollView, Text, SafeAreaView, Alert } from 'react-native';

import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';

import Firmalar from './Firmalar';
import Kullanicilar from './Kullanicilar';
import MasrafDep from './MasrafDep';
import MasrafMer from './MasrafMer';
import OdemeListesi from './OdemeListesi';
import Santiyeler from './Santiyeler';
import Login from './Login';

import { useDispatch, useSelector } from 'react-redux';
import { colors_ } from '../staticData/ColorStyle';
import { ActionsReducer_ } from '../store/actionState/ActionsReducer';
import { drawerLabel, drawerName } from '../staticData/tablesModel';
import { imageexit, imagefirma, imagekullanici, imagelogo, imagemdep, imagemmas, imageodeme, imagesantiye } from '../staticData/ImagePath';

function App({ navigation }) {

  const { usersR } = useSelector(state => state.usersR);
  const [loading, setLoading] = useState(false)

  const dispatch = useDispatch()

  const Drawer = createDrawerNavigator();

  const showConfirmDialog = (props) => {
    return Alert.alert(
      "Uyarı",
      "Uygulamadan çıkış yapmak istediğinize eminmisiniz ?",
      [
        {
          text: "Tamam", onPress: () => {
            props.navigation.closeDrawer()
            setTimeout(() => {
              dispatch(ActionsReducer_.set_users_clear())
            }, 200);
          }
        },
        { text: "Vazgeç", }
      ]
    );
  }

  useEffect(() => {

    const addListener = navigation.addListener('focus', (e) => { console.log("set focus..."); })

    return () => { addListener() }

  }, [navigation])

  useEffect(() => { usersR.length === 0 ? setLoading(true) : setLoading(false) }, [usersR])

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
          <View style={{ opacity: 0.3, borderWidth: 0.2, marginTop: 15 }}></View>
        </View>

        {menuElements(imageodeme(), drawerLabel.OdemeListesi, () => props.navigation.navigate(drawerName.OdemeListesi))}
        {menuElements(imagekullanici(), drawerLabel.Kullanicilar, () => props.navigation.navigate(drawerName.Kullanicilar))}
        {menuElements(imagefirma(), drawerLabel.Firmalar, () => props.navigation.navigate(drawerName.Firmalar))}
        {menuElements(imagesantiye(), drawerLabel.Santiyeler, () => props.navigation.navigate(drawerName.Santiyeler))}
        {menuElements(imagemdep(), drawerLabel.MasrafDep, () => props.navigation.navigate(drawerName.MasrafDep))}
        {menuElements(imagemmas(), drawerLabel.MasrafMer, () => props.navigation.navigate(drawerName.MasrafMer))}
        {menuElements(imageexit(), drawerLabel.Exit, () => showConfirmDialog(props))}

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

      {<Login loading={loading} ></Login>}

    </SafeAreaView>
  </>
}

export default App

