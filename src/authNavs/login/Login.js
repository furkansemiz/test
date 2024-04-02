import React, { useState } from 'react';
import { View, Text, Modal, StyleSheet, ScrollView, Dimensions } from 'react-native';

import Prp from "../../components/Prp";
import { lang_ } from '../../staticData/tr';
import { colors_ } from '../../staticData/ColorStyle';
import { useDispatch } from 'react-redux';
import { imagekullanici, imagelogo, imagemail, imagepassword } from '../../staticData/ImagePath';
import InputBoxNormalimg from "../../components/InputBoxNormalimg";
import BtnOne from "../../components/BtnOne";
import { ActionsReducer_ } from '../../store/actionState/ActionsReducer';
import ModalAlert from "../../components/ModalAlert";
import { setLogin } from '../../config/ApiHelper';
import { urls } from '../../config/ApiUrl';
import { columns } from '../../config/ApiTablesCol';

const App = ({ navigation, route }) => {

  const { token, tokenFirebase } = route.params;

  const dispatch = useDispatch()

  const [loading_, setLoading] = useState(false)
  const [email_, setEmail] = React.useState("");
  const [pass_, setPass] = React.useState("");
  const [modalalert, setmodalalert] = useState(false)
  const [modalalertmsg, setmodalalertmsg] = useState("")

  async function setLogin_(email, pass) {
    setLoading(true)
    try {
      const res = await setLogin(token, tokenFirebase, email, pass, urls.login)
      setLoading(false)
      if (res[columns.sonuc] === 1) {
        dispatch(ActionsReducer_.set_users([res]))
      } else {
        setmodalalertmsg(res["msg"])
        setmodalalert(true)
      }
    } catch (error) {
      setLoading(false)
    }
  }

  return <>
    <ScrollView nestedScrollEnabled={true} scrollIndicatorInsets={{ right: 1 }} style={{ width: '100%' }}>

      <View style={{ ...styles.container, height: Dimensions.get('window').height }}>

        <View style={{ top: 20, width: '60%', height: '30%' }}>
          {imagelogo()}
        </View>

        <View style={{ ...styles.viewParent }}>
          <Text style={{ ...styles.txt }}>Giriş Yap</Text>
        </View>

        <View style={{ ...styles.viewParent }}>

          <InputBoxNormalimg sc={false} img={imagemail()} tag={"E-Posta"} inputvalue={email_} inputOct={(val) => { setEmail(val) }}></InputBoxNormalimg>

          <InputBoxNormalimg sc={true} img={imagepassword()} tag={"Şifre"} inputvalue={pass_} inputOct={(val) => { setPass(val) }}></InputBoxNormalimg>

        </View>

        <View style={{ ...styles.viewParent, top: 10, }}>

          <BtnOne mb={10} label={"Giriş Yap"} onClick={() => { setLogin_(email_, pass_) }} />

          {/* <BtnOne bgColor={colors_.color_blue} label={"Kayıt Ol"} onClick={() => { navigation.navigate('Register') }} /> */}

        </View>


        <ModalAlert loading={modalalert} label1={modalalertmsg} btnOk={() => { setmodalalert(false) }}></ModalAlert>

      </View>

      {loading_ && <View style={{ width: '100%', height: '100%', position: 'absolute' }}>
        < Prp txt={lang_.loading}></Prp>
      </View>}

    </ScrollView>
  </>

}

const styles = StyleSheet.create({
  container: { width: '100%', backgroundColor: 'white', height: '100%', justifyContent: 'flex-start', alignItems: 'center' },
  modalBackground: { flex: 1, alignItems: 'center', backgroundColor: colors_.color_white },
  viewParent: { width: '85%', height: 100, top: 10, justifyContent: 'center', alignItems: 'center' },
  txt: { width: '100%', textAlign: 'center', fontSize: 24, top: 10, fontWeight: 'bold', color: colors_.color_lbl1, opacity: 0.7 }
});


export default App;
