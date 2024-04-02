import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { lblSize } from '../staticData/SizeStyle';

const App = ({ dataSize, a_, b_, c_, d_, e_, ca_, cb_, cc_, cd_, ce_ }) => {

  const styleLabel = StyleSheet.create({
    fontSize: lblSize.labelSizeSm,
    color: colors_.color_lbl1,
    opacity: 0.6,
  })

  const styleTouch = StyleSheet.create({
    justifyContent: 'space-between'
  })

  function touchFunction(title, styleTouch, ce_, styleLabel, e_, dataSize) {
    return <TouchableOpacity style={{ ...styleTouch, height: 25 }} onPress={() => { ce_(); }}>
      <Text style={{ ...styleLabel }}>{title}{e_ && (dataSize !== "-" && " (" + dataSize + ")")}</Text>
      {e_ && <View style={{ borderWidth: 0.5, borderColor: colors_.color_theme }}></View>}
    </TouchableOpacity>;
  }

  return <View style={{ marginBottom: 10, width: '100%', justifyContent: 'space-between', alignItems: 'center', flexDirection: 'row' }}>
    <ScrollView horizontal nestedScrollEnabled={true} scrollIndicatorInsets={{ right: 1 }} style={{ width: '100%' }}>
      {touchFunction("Onay Bekleyen ", styleTouch, ca_, styleLabel, a_, dataSize)}
      {touchFunction("Bekleyen", styleTouch, cb_, { ...styleLabel, marginLeft: 10 }, b_, dataSize)}
      {touchFunction("Onaylanan ", styleTouch, cc_, { ...styleLabel, marginLeft: 10 }, c_, dataSize)}
      {touchFunction("Reddedilen ", styleTouch, cd_, { ...styleLabel, marginLeft: 10 }, d_, dataSize)}
      {touchFunction("Tamamlanan ", styleTouch, ce_, { ...styleLabel, marginLeft: 10 }, e_, dataSize)}
    </ScrollView>
  </View>
}

export default App;

