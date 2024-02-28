import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { imageright } from '../staticData/ImagePath';

const App = ({ label, onClick }) => {

  const styleLabel = StyleSheet.create({
    fontSize: 10,
    color: colors_.color_white,
  })

  const styleTouch = StyleSheet.create({
    height: 25,
    width: '30%',
    backgroundColor: colors_.color_btnok,
    alignItems: 'center',
    borderTopLeftRadius: 15,
    borderBottomRightRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-evenly'
  })

  return <>
    <TouchableOpacity style={{ ...styleTouch }} onPress={() => { onClick() }}>
      <Text style={{ ...styleLabel }}>{label}</Text>
      {imageright()}
    </TouchableOpacity>
  </>
}

export default App;
