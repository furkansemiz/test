import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { lblSize } from '../staticData/SizeStyle';

const App = ({ mb = 0, label1, fontsize = 12, cb = colors_.color_black, fw = 'bold', op = 1}) => {

  const styleLabel = StyleSheet.create({
    marginBottom: mb,
    fontSize: lblSize.labelSizeSm,
    textAlign: 'left',
    fontWeight: fw,
    color: cb,
    opacity: op
  })

  const styleView = StyleSheet.create({
    width: '100%',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'flex-start'
  })

  return <>
    <View style={{ ...styleView }}>
      <Text style={{ ...styleLabel, fontSize: fontsize }}>{label1}</Text>
    </View>
  </>
}

export default App;
