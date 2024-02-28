
import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { TextInput } from 'react-native-paper';
import { imageback } from '../staticData/ImagePath';

const App = ({ data, img = null, onClick }) => {

  return <>
    <View style={{ width: '100%', height: 40, flexDirection: 'row', top: 10, marginBottom: 10, justifyContent: 'space-between' }}>
      <View style={{ position: 'absolute', width: '100%', height: 40, justifyContent: 'flex-end', alignItems: 'center', flexDirection: 'row', paddingRight: 10 }}>
        {img && img}
      </View>
      <TouchableOpacity style={{ borderWidth: 1, borderRadius: 5, borderColor: colors_.color_label_silver, justifyContent: 'center', width: '100%', height: 40 }}
        onPress={() => {
          onClick()
        }}>
        <Text style={{ left: 15, opacity: 0.7, color: 'black' }} >{data}</Text>
      </TouchableOpacity>
    </View>
  </>
}

export default App;
