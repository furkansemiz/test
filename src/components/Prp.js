import React from 'react';
import { Text, View, Modal, ActivityIndicator, StyleSheet } from 'react-native';
import { btnSize } from '../staticData/SizeStyle';
import { colors_ } from '../staticData/ColorStyle';

const Prp = ({ txt }) => {
  return <>
    <View style={{...styles.container,position:'absolute'}}>
      <View style={styles.activityIndicatorWrapper}>
        <ActivityIndicator size="large" color={colors_.color_theme} />
        <Text style={{ ...styles.loadingText, color: colors_.color_theme, fontSize: btnSize.btnSizeMd }}>{txt}</Text>
      </View>
    </View>
  </>
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activityIndicatorWrapper: {
    width: '60%',
    height: 150,
    backgroundColor: colors_.color_white,
    paddingTop: 5,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
  },
});

export default Prp;


