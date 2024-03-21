import React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { lblSize } from '../staticData/SizeStyle';

const App = ({ lWd = '40%', price = false, wd = 40, label1, label2, color1 = colors_.color_lbl1, colors__ = colors_.color_lbl1, mb = 10 }) => {

  const styleLabel = StyleSheet.create({
    fontSize: lblSize.labelSizeSm,
    color: colors_.color_white,
    fontWeight: '500',
    alignItems: 'flex-start'
  })

  const styleView = StyleSheet.create({
    width: Dimensions.get('window').width - wd,
    marginBottom: mb,
    flexDirection: 'row',
    justifyContent: 'space-between'
  })

  return <>
    <View style={{ ...styleView }}>
      <Text style={{ ...styleLabel, width: lWd,  opacity: 0.9, textAlign: 'left', color: color1 }}>{label1}</Text>
      <Text style={{ ...styleLabel, flex: 1, opacity: 0.9, textAlign: 'right', color: colors__ }}>{label2}</Text>
    </View>
  </>
}

export default App;
