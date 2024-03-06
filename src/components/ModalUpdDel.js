import React from 'react';
import { Text, View, Modal, StyleSheet, TouchableOpacity } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';

import { imageclose, imagedel, imageedit } from '../staticData/ImagePath';
import { add } from 'react-native-reanimated';

const Prp = ({ add = true, updatebtn = true, loading, btnUpdate, btnDelete, btnCancel }) => {
  return <Modal
    transparent={true}
    animationType="fade"
    visible={loading}
    onRequestClose={() => { }}>
    <View style={styles.modalBackground}>
      <View style={styles.activityIndicatorWrapper}>

        <View style={{ width: '80%', height: 100, justifyContent: add ? 'space-between' : 'flex-end' }}>

          {updatebtn && <TouchableOpacity style={{ ...styles.btn }} onPress={() => { btnUpdate() }}>
            {imageedit()}
            <Text style={{ color: colors_.color_blue }}>Düzenle</Text>
          </TouchableOpacity>}

          {add && <TouchableOpacity style={{ ...styles.btn, justifyContent: 'flex-start' }} onPress={() => { btnDelete() }}>
            {imagedel()}
            <Text style={{ marginLeft: 20, color: colors_.color_orange }}>Sil</Text>
          </TouchableOpacity>}

          <TouchableOpacity style={{ ...styles.btn }} onPress={() => { btnCancel() }}>
            {imageclose()}
            <Text style={{ color: colors_.color_label_silver }}>Vazgeç</Text>
          </TouchableOpacity>

        </View>

      </View>
    </View>
  </Modal>
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '50%',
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
    width: '50%',
    height: 140,
    backgroundColor: colors_.color_white,
    paddingTop: 5,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  btn: {
    width: '60%', justifyContent: add ? 'space-between' : 'center', flexDirection: 'row', alignItems: 'center'
  }
});

export default Prp;


