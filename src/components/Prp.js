import React from 'react';
import { Text, View, Modal, ActivityIndicator, StyleSheet } from 'react-native';
import { btnSize } from '../staticData/SizeStyle';
import { colors_ } from '../staticData/ColorStyle';

const Prp = ({ loading, txt }) => {
  return <>
    <View style={styles.container}>
      <Modal
        transparent={true}
        animationType="fade"
        visible={loading}
        onRequestClose={() => { }}>
        <View style={styles.modalBackground}>
          <View style={styles.activityIndicatorWrapper}>
            <ActivityIndicator size="large" color={colors_.color_theme} />
            <Text style={{ ...styles.loadingText, color: colors_.color_theme, fontSize: btnSize.btnSizeMd }}>{txt}</Text>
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
    width: '60%',
    height: 150,
    backgroundColor: colors_.color_white,
    paddingTop: 5,
    borderRadius: 5,
    display: 'flex',
    justifyContent:'space-evenly',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
  },
});

export default Prp;


