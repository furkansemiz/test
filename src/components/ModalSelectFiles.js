import React from 'react';
import { Text, View, Modal, StyleSheet, TouchableOpacity } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';

import { imagecamera, imageclose, imagedel, imageedit, imagefiles } from '../staticData/ImagePath';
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
            {imagecamera()}
            <Text style={{ marginLeft: 20 }}>Kameradan Görüntü Çek</Text>
          </TouchableOpacity>}

          {<TouchableOpacity style={{ ...styles.btn, justifyContent: 'flex-start' }} onPress={() => { btnDelete() }}>
            {imagefiles()}
            <Text style={{ marginLeft: 20 }}>Dosyalardan Seç</Text>
          </TouchableOpacity>}

          <TouchableOpacity style={{ ...styles.btn }} onPress={() => { btnCancel() }}>
            {imageclose()}
            <Text style={{ marginLeft: 20 }}>Vazgeç</Text>
          </TouchableOpacity>

        </View>

      </View>
    </View>
  </Modal>
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '70%',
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
    width: '70%',
    height: 140,
    backgroundColor: colors_.color_white,
    paddingTop: 5,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  btn: {
    width: '100%', justifyContent: 'flex-start', flexDirection: 'row', alignItems: 'center'
  }
});

export default Prp;


