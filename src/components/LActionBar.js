import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { imagemenu } from '../staticData/ImagePath';

const App = ({ navigation, label,addClick }) => {
  return <>
    <View style={{ width: '100%', height: 50, justifyContent: 'space-between', alignItems: 'center', flexDirection: 'row' }}>
      <TouchableOpacity style={{ width: 50 }} onPress={() => { navigation.openDrawer() }}>
        {imagemenu()}
      </TouchableOpacity>
      <TouchableOpacity style={{}} onPress={() => { navigation.openDrawer() }}>
        <Text style={{ color: colors_.color_lbl1 }}>{label}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={{ width: 50 }} onPress={() => { addClick() }}>
        <Text style={{ color: colors_.color_theme, }}>Ekle</Text>
      </TouchableOpacity>
    </View>
  </>
}

const style = StyleSheet.create({
  cardRow: { width: '100%', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' },
  cardContainer: { width: '100%', justifyContent: 'center', alignItems: 'center', paddingLeft: 10, paddingRight: 10, paddingBottom: 10 }
})

export default App;
