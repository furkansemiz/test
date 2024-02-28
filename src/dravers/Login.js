import React, { useState } from 'react';
import { View, Text, Modal, StyleSheet } from 'react-native';

import Prp from "../components/Prp";
import { lang_ } from '../staticData/tr';
import { colors_ } from '../staticData/ColorStyle';
import { useDispatch } from 'react-redux';
import { imagekullanici, imagelogo, imagemail } from '../staticData/ImagePath';
import InputBoxNormalimg from "../components/InputBoxNormalimg";
import BtnOne from "../components/BtnOne";
import { ActionsReducer_ } from '../store/actionState/ActionsReducer';

const App = ({ loading }) => {

  const dispatch = useDispatch()

  const [loading_, setLoading] = useState(false)
  const [email_, setEmail] = React.useState("");
  const [pass_, setPass] = React.useState("");

  return <>
    <View style={{ ...styles.container }}>

      <Modal
        transparent={true}
        animationType="fade"
        visible={loading}
        onRequestClose={() => { }}>
        <View style={styles.modalBackground}>
          <View style={{ width: '70%', height: '30%' }}>
            {imagelogo()}
          </View>

          <View style={{ ...styles.viewParent }}>
            <Text style={{...styles.txt}}>Giriş Yap</Text>
          </View>

          <View style={{ ...styles.viewParent }}>

            <InputBoxNormalimg sc={false} img={imagemail()} tag={"E-Posta"} inputvalue={email_} inputOct={(val) => { setEmail(val) }}></InputBoxNormalimg>

            <InputBoxNormalimg sc={true} img={imagekullanici()} tag={"Şifre"} inputvalue={pass_} inputOct={(val) => { setPass(val) }}></InputBoxNormalimg>

          </View>

          <View style={{ ...styles.viewParent }}>
            <BtnOne label={"Giriş Yap"} onClick={() => { dispatch(ActionsReducer_.set_users([{ id: 1, name: "Metin Taşdelen" }])) }}></BtnOne>
          </View>

        </View>
      </Modal>

      {< Prp loading={loading_} txt={lang_.loading} />}

    </View>

  </>
}

const styles = StyleSheet.create({
  container: { width: '100%', height: '100%', justifyContent: 'flex-start', alignItems: 'center' },
  modalBackground: { flex: 1, alignItems: 'center', backgroundColor: colors_.color_white },
  viewParent: { width: '85%', height: 100, justifyContent: 'center', alignItems: 'center' },
  txt:{ width: '100%', textAlign: 'center', fontSize: 30, fontWeight: 'bold', color: colors_.color_lbl1, opacity: 0.7 }
});


export default App;
