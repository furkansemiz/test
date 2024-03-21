import React, { useState } from 'react';
import { View, Text, Modal, StyleSheet, ScrollView, Dimensions } from 'react-native';

import Prp from "../components/Prp";
import { lang_ } from '../staticData/tr';
import { colors_ } from '../staticData/ColorStyle';
import { useDispatch } from 'react-redux';
import { imagekullanici, imagelogo, imagemail, imagepassword } from '../staticData/ImagePath';
import InputBoxNormalimg from "../components/InputBoxNormalimg";
import BtnOne from "../components/BtnOne";
import { ActionsReducer_ } from '../store/actionState/ActionsReducer';
import ModalAlert from "../components/ModalAlert";
import { setLogin, setRegister } from '../config/ApiHelper';
import { urls } from '../config/ApiUrl';
import { columns } from '../config/ApiTablesCol';

const App = ({ navigation, route }) => {

  const { token, tokenFirebase } = route.params;

  const dispatch = useDispatch()

  const [loading_, setLoading] = useState(false)
  const [username_, setUsername] = React.useState("");
  const [email_, setEmail] = React.useState("");
  const [pass_, setPass] = React.useState("");
  const [pass_t, setPasst] = React.useState("");
  const [modalalert, setmodalalert] = useState(false)
  const [modalalertmsg, setmodalalertmsg] = useState("")

  async function setRegister_(username, email, pass, pass2) {
    try {

      if (username === "" || email === "") {

        setmodalalertmsg("Kullanıcı adı yada email boş")
        setmodalalert(true)
        return
      }

      if (!pass.includes(pass2)) {

        setmodalalertmsg("Şifreler eşleşmiyor...")
        setmodalalert(true)
        return
      }

      setLoading(true)

      const res = await setRegister(token, username, email, pass, urls.register)
      setLoading(false)
      if (res[columns.sonuc] === 1) {
        navigation.navigate('Login')
        // dispatch(ActionsReducer_.set_users([res]))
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

        <View style={{ top: 10, width: '60%', height: '30%' }}>
          {imagelogo()}
        </View>

        <View style={{}}>
          <Text style={{ ...styles.txt }}>Kayıt Ol</Text>
        </View>
        <View style={{ ...styles.viewParent }}>

          <InputBoxNormalimg sc={false} img={imagekullanici()} tag={"Kullanıcı Adı"} inputvalue={username_} inputOct={(val) => { setUsername(val) }}></InputBoxNormalimg>

          <InputBoxNormalimg sc={false} img={imagemail()} tag={"E-Posta"} inputvalue={email_} inputOct={(val) => { setEmail(val) }}></InputBoxNormalimg>

          <InputBoxNormalimg sc={true} img={imagepassword()} tag={"Şifre"} inputvalue={pass_} inputOct={(val) => { setPass(val) }}></InputBoxNormalimg>

          <InputBoxNormalimg sc={true} img={imagepassword()} tag={"Şifre Tekrar"} inputvalue={pass_t} inputOct={(val) => { setPasst(val) }}></InputBoxNormalimg>

          <View style={{ width: '100%', height: 100, top: 20 }}>
            <BtnOne mb={10} label={"Kayıt Ol"} onClick={() => { setRegister_(username_, email_, pass_, pass_t) }} />
            <BtnOne bgColor={colors_.color_blue} label={"Giriş Yap"} onClick={() => { navigation.navigate('Login') }} />
          </View>


        </View>
        <ModalAlert loading={modalalert} label1={modalalertmsg} btnOk={() => { setmodalalert(false) }}></ModalAlert>
      </View >
    </ScrollView>
    {loading_ && < Prp txt={lang_.loading}></Prp>
    }
  </>
}

const styles = StyleSheet.create({
  container: { width: '100%', backgroundColor: 'white', height: '100%', justifyContent: 'flex-start', alignItems: 'center' },
  modalBackground: { flex: 1, alignItems: 'center', backgroundColor: colors_.color_white },
  viewParent: { width: '85%', height: '70%', justifyContent: 'flex-start', top: 20, alignItems: 'center' },
  txt: { width: '100%', textAlign: 'center', fontSize: 24, fontWeight: 'bold', color: colors_.color_lbl1, opacity: 0.7 }
})


export default App;
