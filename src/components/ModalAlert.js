import React from 'react';
import { Text, View, Modal, ActivityIndicator, StyleSheet } from 'react-native';
import { btnSize, lblSize } from '../staticData/SizeStyle';
import { colors_ } from '../staticData/ColorStyle';
import BtnOne from "./BtnOne";
import LabelNormal from "./LabelNormal";

const Prp = ({ loading, label1, btnOk }) => {
  return <>
    <View style={styles.container}>
      <Modal
        transparent={true}
        animationType="fade"
        visible={loading}
        onRequestClose={() => { }}>
        <View style={styles.modalBackground}>
          <View style={styles.activityIndicatorWrapper}>

            <Text style={{ top: 10, fontSize: lblSize.labelSizeSmX, width: '100%', textAlign: 'center' }} >{label1}</Text>

            <BtnOne bgColor={colors_.color_theme} h={40} mb={10} label={"TAMAM"} onClick={() => { btnOk() }}></BtnOne>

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
    height: 150,
    paddingLeft:10,
    paddingRight:10,
    backgroundColor: colors_.color_white,
    paddingTop: 5,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  }
});

export default Prp;


