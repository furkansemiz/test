
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { TextInput } from 'react-native-paper';
import { imageback } from '../staticData/ImagePath';

const App = ({ keyboard = "default", mt = false, ds = false, label = "Email", inputvalue, inputOct }) => {

  return <>
    <View style={{ marginBottom: 10, width: '100%', flexDirection: 'row', justifyContent: 'space-between' }}>
      <TextInput
        keyboardType={keyboard}
        multiline={mt}
        disabled={ds}
        style={{ backgroundColor: colors_.color_white, left: 0, width: '100%', height: mt ? 100 : 40, borderRadius: 25 }}
        mode='outlined'
        label={label}
        value={inputvalue}
        textColor={colors_.color_label_silver}
        activeOutlineColor={colors_.color_black}
        outlineStyle={{ borderRadius: 5, borderColor: colors_.color_label_silver, borderWidth: 1, opacity: 0.5 }}
        onChangeText={text => inputOct(text)} />
    </View>
  </>
}

export default App;
