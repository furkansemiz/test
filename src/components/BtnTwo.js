import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { imageright } from '../staticData/ImagePath';
import { lblSize } from '../staticData/SizeStyle';

const App = ({wd='30%', label, onClick }) => {

  const styleLabel = StyleSheet.create({
    fontSize: lblSize.labelSizeSm,
    color: colors_.color_white,
  })

  const styleTouch = StyleSheet.create({
    height: 25,
    width: wd,
    backgroundColor: colors_.color_btnok,
    alignItems: 'center',
    borderTopLeftRadius: 10,
    borderBottomRightRadius: 5,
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
