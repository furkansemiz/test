import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';

const App = ({ label1, label2, colors__ = colors_.color_lbl1 }) => {

  const styleLabel = StyleSheet.create({
    size: 10,
    color: colors_.color_white,
  })

  const styleView = StyleSheet.create({
    width: '90%',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between'
  })

  return <>
    <View style={{ ...styleView }}>
      <Text style={{ ...styleLabel, textAlign: 'left', color: colors_.color_lbl1 }}>{label1}</Text>
      <Text style={{ ...styleLabel, textAlign: 'right', color: colors__ }}>{label2}</Text>
    </View>
  </>
}

export default App;
