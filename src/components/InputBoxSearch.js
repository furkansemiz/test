
import React from "react";
import { View } from "react-native";
import { TextInput } from 'react-native-paper';
import { colors_ } from "../staticData/ColorStyle";

const App = ({ searchFunc, searchParamA, searchValue, sc, img }) => {
  return <>
    <View style={{ width: '100%', height: 50, flexDirection: 'row', marginBottom: 10, justifyContent: 'space-between' }}>
      <TextInput
        style={{ backgroundColor: colors_.color_white, paddingLeft: 20, width: '100%', }}
        mode='outlined'
        secureTextEntry={sc}
        label={searchParamA}
        value={searchValue}
        placeholder={searchParamA}
        textColor={colors_.color_label_silver}
        activeOutlineColor={colors_.color_black}
        outlineStyle={{ borderRadius: 5, borderColor: colors_.color_label_silver, borderWidth: 1, opacity: 0.5 }}
        onChangeText={(text) => searchFunc(text)}
        onClear={(text) => searchFunc(text)}
      />

      <View style={{ left: 5, top: 10, position: 'absolute', width: '100%', height: 40, justifyContent: 'flex-start', alignItems: 'center', flexDirection: 'row' }}>
        {img && img}
      </View>
    </View>
  </>
}
export default App
