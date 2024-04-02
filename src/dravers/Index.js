import React, { } from 'react';
import { View, TouchableOpacity, ScrollView, Text, SafeAreaView, Alert} from 'react-native';

import { createDrawerNavigator } from '@react-navigation/drawer';

import Firmalar from './modulePayments/companies/Firmalar';
import Kullanicilar from './modulePayments/users/Kullanicilar';
import MasrafDep from './modulePayments/expenseDepart/MasrafDep';
import MasrafMer from './modulePayments/costCenter/MasrafMer';
import OdemeListesi from './modulePayments/payList/PayList';
import Santiyeler from './modulePayments/constructionSites/Santiyeler';
import KullaniciProjeEkle from './modulePayments/usersProjectAdd/UsersProjectAdd';
import { useDispatch, useSelector } from 'react-redux';
import { ActionsReducer_ } from '../store/actionState/ActionsReducer';
import { drawerLabel, drawerName } from '../staticData/tablesModel';
import { imageexit, imagefirma, imagekullanici, imagelogo, imagemdep, imagemmas, imageodeme, imagesantiye } from '../staticData/ImagePath';
import { roles, strParser, user_name, user_rol } from '../staticData/StaticVariableMethod';
import { colors_ } from '../staticData/ColorStyle';
import { lblSize } from '../staticData/SizeStyle';

function App() {

  const dispatch = useDispatch()
  const { usersR } = useSelector(state => state.usersR);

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
              dispatch(ActionsReducer_.set_odeme_clear())
              dispatch(ActionsReducer_.set_users_clear())
            }, 200);
          }
        },
        { text: "Vazgeç", }
      ]
    );
  }

  function menuElements(img, label, onClick_) {
    return <>
      <TouchableOpacity style={{ flexDirection: 'row', width: '100%', height: 40, justifyContent: 'flex-start', alignItems: 'center', marginBottom: 5 }} onPress={() => { onClick_() }}>
        <View style={{
          marginLeft: 20,
          marginRight: 10
        }}>{img}</View>
        <Text style={{
          fontWeight: '500',
          fontSize: lblSize.labelSizeSm,
          color: colors_.color_black,
        }}>{label}</Text>
      </TouchableOpacity>
    </>
  }

  function CustomDrawerContent(props) {
    return <SafeAreaView style={{ flex: 1 }}>
      <ScrollView nestedScrollEnabled={true} scrollIndicatorInsets={{ right: 1 }} style={{ width: '100%' }}>

        <View style={{ width: '100%', height: 190, marginBottom: 30 }}>

          <View style={{ marginBottom: 20, width: '100%', height: 160 }}>
            {imagelogo()}
          </View>

          <View style={{ width: '100%', height: 50, top: -20, justifyContent: 'center', alignItems: 'flex-start', paddingLeft: 10, borderBottomWidth: 0.2 }}>
            <Text style={{
              marginBottom: 5,
              fontWeight: '500',
              fontSize: lblSize.labelSizeSm,
              color: colors_.color_red, color: "black", opacity: 0.7
            }}>Kullanıcı : {strParser(user_name(usersR), 22)}</Text>
            <Text style={{
              marginBottom: 5,
              fontWeight: '500',
              fontSize: lblSize.labelSizeSm,
              color: colors_.color_red, color: "black", opacity: 0.7
            }}>Rol : {strParser(user_rol(usersR), 25) === roles.rol_I_ ? "Gözetleme Modu" : strParser(user_rol(usersR), 25)}</Text>
            <Text style={{
              marginBottom: 25,
              fontWeight: '500',
              fontSize: lblSize.labelSizeSm,
              color: colors_.color_red, color: "black", opacity: 0.7
            }}>App Sürüm : {strParser("1.0.6", 50)}</Text>
          </View>

        </View>

        {menuElements(imageodeme(), drawerLabel.OdemeListesi, () => props.navigation.navigate(drawerName.OdemeListesi))}

        {user_rol(usersR) === roles.rol_Admin_ && menuElements(imagekullanici(), drawerLabel.Kullanicilar, () => props.navigation.navigate(drawerName.Kullanicilar))}
        {user_rol(usersR) === roles.rol_Admin_ && menuElements(imagefirma(), drawerLabel.Firmalar, () => props.navigation.navigate(drawerName.Firmalar))}
        {user_rol(usersR) === roles.rol_Admin_ && menuElements(imagesantiye(), drawerLabel.Santiyeler, () => props.navigation.navigate(drawerName.Santiyeler))}
        {user_rol(usersR) === roles.rol_Admin_ && menuElements(imagemdep(), drawerLabel.MasrafDep, () => props.navigation.navigate(drawerName.MasrafDep))}
        {user_rol(usersR) === roles.rol_Admin_ && menuElements(imagemmas(), drawerLabel.MasrafMer, () => props.navigation.navigate(drawerName.MasrafMer))}
        {user_rol(usersR) === roles.rol_Admin_ && menuElements(imagefirma(), drawerLabel.KullaniciProjeEkle, () => props.navigation.navigate(drawerName.KullaniciProjeEkle))}

        {menuElements(imageexit(), drawerLabel.Exit, () => showConfirmDialog(props))}

      </ScrollView>
    </SafeAreaView>
  }

  return <Drawer.Navigator  initialRouteName={drawerLabel.OdemeListesi}
    drawerContent={props => <CustomDrawerContent {...props} />} screenOptions={{
      drawerPosition: 'left',
      headerShown: false,
      drawerInactiveTintColor: 'white',
      drawerItemStyle: { borderRadius: 5, left: -5, width: '95%', justifyContent: 'center' }
    }}>

    <Drawer.Screen name={drawerName.OdemeListesi} component={OdemeListesi} />
    <Drawer.Screen name={drawerName.Firmalar} component={Firmalar} />
    <Drawer.Screen name={drawerName.Santiyeler} component={Santiyeler} />
    <Drawer.Screen name={drawerName.MasrafDep} component={MasrafDep} />
    <Drawer.Screen name={drawerName.MasrafMer} component={MasrafMer} />
    <Drawer.Screen name={drawerName.Kullanicilar} component={Kullanicilar} />
    <Drawer.Screen name={drawerName.KullaniciProjeEkle} component={KullaniciProjeEkle} />

  </Drawer.Navigator>
}

export default App

