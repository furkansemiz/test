
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { TextInput } from 'react-native-paper';
import { imageback } from '../staticData/ImagePath';

const App = ({ inputvalue, inputOct}) => {

  return <>
    <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between' }}>
      <TextInput
        style={{ backgroundColor: colors_.color_white, left: 0, width: '100%', height: 40, borderRadius: 10 }}
        mode='outlined'
        label="Email"
        value={inputvalue}
        textColor={colors_.color_label_silver}
        activeOutlineColor={colors_.color_black}
        outlineStyle={{ borderRadius: 5, borderWidth: 1, opacity: 0.6, borderColor: 'black' }}
        onChangeText={text => inputOct(text)} />
    </View>
  </>
}

export default App;
