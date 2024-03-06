import React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { lblSize } from '../staticData/SizeStyle';

const App = ({wd=40, label1, label2, colors__ = colors_.color_lbl1,mb=10 }) => {

  const styleLabel = StyleSheet.create({
    fontSize: lblSize.labelSizeSm,
    color: colors_.color_white,
  })

  const styleView = StyleSheet.create({
    width: Dimensions.get('window').width - wd,
    marginBottom:mb,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between'
  })

  return <>
    <View style={{ ...styleView}}>
      <Text style={{ ...styleLabel, opacity:0.7, textAlign: 'left', color: colors_.color_lbl1 }}>{label1}</Text>
      <Text style={{ ...styleLabel, opacity:0.9,textAlign: 'right', color: colors__ }}>{label2}</Text>
    </View>
  </>
}

export default App;
