import React from 'react';
import { Text, View, Modal, StyleSheet } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import BtnOne from "../components/BtnOne";
import { lblSize } from '../staticData/SizeStyle';

const Prp = ({ loading, label1, label2, btnYes, btnNo }) => {
  return <>
    <View style={styles.container}>
      <Modal
        transparent={true}
        animationType="fade"
        visible={loading}
        onRequestClose={() => { }}>
        <View style={styles.modalBackground}>
          <View style={styles.activityIndicatorWrapper}>

            <View style={{ width: '100%', justifyContent: 'space-around' }}>
              <Text style={{ marginBottom: 20, fontWeight: 'bold', color: 'black', fontSize: lblSize.labelSizeLg, width: '100%', textAlign: 'center' }} >{"Kayıt Silinsin mi?"}</Text>

              <Text style={{ fontSize: lblSize.labelSizeSmX, width: '100%', textAlign: 'center' }} >{"Bu işlem kalıcı bir işlemdir. Silinen kayıt geri getirilemez!"}</Text>
            </View>

            <View style={{ width: '80%', height: 100, justifyContent: 'space-between' }}>

              <BtnOne h={40} label={"Onayla"} onClick={() => { btnYes() }}></BtnOne>

              <BtnOne txtColor={colors_.color_black} bgColor={colors_.color_transparent} h={40} label={"Vazgeç"} onClick={() => { btnNo() }}></BtnOne>

            </View>

          </View>
        </View>
      </Modal>
    </View>
  </>
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)'
  },
  activityIndicatorWrapper: {
    width: '90%',
    height: 250,
    backgroundColor: colors_.color_white,
    paddingTop: 5,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  }
});

export default Prp;


