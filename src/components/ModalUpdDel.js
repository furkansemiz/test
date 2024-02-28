import React from 'react';
import { Text, View, Modal, StyleSheet, TouchableOpacity } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';

import { imagedel, imageedit } from '../staticData/ImagePath';

const Prp = ({ loading, btnUpdate, btnDelete, btnCancel }) => {
  return <>
    <View style={styles.container}>
      <Modal
        transparent={true}
        animationType="fade"
        visible={loading}
        onRequestClose={() => { }}>
        <View style={styles.modalBackground}>
          <View style={styles.activityIndicatorWrapper}>

            <View style={{ width: '80%', height: 100, justifyContent: 'space-between' }}>

              <TouchableOpacity style={{ ...styles.btn }} onPress={() => { btnUpdate() }}>
                {imageedit()}
                <Text style={{ color: colors_.color_blue }}>Düzenle</Text>
              </TouchableOpacity>

              <TouchableOpacity style={{ ...styles.btn, justifyContent: 'flex-start' }} onPress={() => { btnDelete() }}>
                {imagedel()}
                <Text style={{ marginLeft: 20, color: colors_.color_orange }}>Sil</Text>
              </TouchableOpacity>

              <TouchableOpacity style={{ ...styles.btn }} onPress={() => { btnCancel() }}>
                <Text style={{ left: 35, color: colors_.color_label_silver }}>Vazgeç</Text>
              </TouchableOpacity>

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
    width: '60%', justifyContent: 'space-between', flexDirection: 'row', alignItems: 'center'
  }
});

export default Prp;


