import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';

const App = ({ label, onClick }) => {

  const styleLabel = StyleSheet.create({
    size: 12,
    color: colors_.color_white,
  })

  const styleTouch = StyleSheet.create({
    height: 40,
    width: '80%',
    borderRadius: 20,
    backgroundColor: colors_.color_btnok,
    justifyContent: 'center',
    alignItems: 'center'
  })

  return <>
    <TouchableOpacity style={{ ...styleTouch }} onPress={() => { onClick() }}>
      <Text style={{ ...styleLabel }}>{label}</Text>
    </TouchableOpacity>
  </>
}

export default App;
