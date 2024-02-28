import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { lblSize } from '../staticData/SizeStyle';

const App = ({txtColor=colors_.color_white, label, onClick, h = 40, mb = 0, bgColor = colors_.color_btnok }) => {

  const styleLabel = StyleSheet.create({
      fontSize: lblSize.labelSizeSmX,
    color: txtColor,
  })

  const styleTouch = StyleSheet.create({
    height: h,
    marginBottom: mb,
    width: '100%',
    borderRadius: 48,
    backgroundColor: bgColor,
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
