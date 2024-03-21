
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { TextInput } from 'react-native-paper';

const App = ({ sc, img, tag, inputvalue, inputOct }) => {

  return <>
    <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between' }}>
      <TextInput
        style={{ backgroundColor: colors_.color_white, paddingLeft: 25, width: '100%', borderRadius: 10 }}
        mode='outlined'
        secureTextEntry={sc}
        label={tag}
        value={inputvalue}
        textColor={colors_.color_label_silver}
        activeOutlineColor={colors_.color_black}
        outlineStyle={{ borderRadius: 5, borderWidth: 1, opacity: 0.6, borderColor: 'black' }}
        onChangeText={text => inputOct(text)} />
      <View style={{ left: 10, top: 12, position: 'absolute', height: 40, justifyContent: 'flex-start', alignItems: 'center', flexDirection: 'row' }}>
        {img && img}
      </View>
    </View>
  </>
}

export default App;
