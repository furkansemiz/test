import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { lblSize } from '../staticData/SizeStyle';

const App = ({ a_, b_, c_, d_, ca_, cb_, cc_, cd_ }) => {

  const styleLabel = StyleSheet.create({
    fontSize: lblSize.labelSizeSm,
    color: colors_.color_lbl1,
    opacity: 0.6,
  })

  const styleTouch = StyleSheet.create({
    height: 30,
    justifyContent: 'space-between'
  })

  return <>
    <View style={{ width: '95%', justifyContent: 'space-between', alignItems: 'center', flexDirection: 'row' }}>
      <TouchableOpacity style={{ ...styleTouch }} onPress={() => { ca_() }}>
        <Text style={{ ...styleLabel }}>{"Bekleyen"}</Text>
        {a_ && <View style={{ marginTop: 5, borderWidth: 0.5, borderColor: colors_.color_theme }}></View>}
      </TouchableOpacity>
      <TouchableOpacity style={{ ...styleTouch }} onPress={() => { cb_() }}>
        <Text style={{ ...styleLabel }}>{"Onaylanan"}</Text>
        {b_ && <View style={{ borderWidth: 0.5, borderColor: colors_.color_theme }}></View>}
      </TouchableOpacity>
      <TouchableOpacity style={{ ...styleTouch }} onPress={() => { cc_() }}>
        <Text style={{ ...styleLabel }}>{"Reddedilen"}</Text>
        {c_ && <View style={{ borderWidth: 0.5, borderColor: colors_.color_theme }}></View>}
      </TouchableOpacity>
      <TouchableOpacity style={{ ...styleTouch }} onPress={() => { cd_() }}>
        <Text style={{ ...styleLabel }}>{"Tamamlanan"}</Text>
        {d_ && <View style={{ borderWidth: 0.5, borderColor: colors_.color_theme }}></View>}
      </TouchableOpacity>
    </View>
  </>
}

export default App;
