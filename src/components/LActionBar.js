import React from 'react';
import { Dimensions, Text, TouchableOpacity, View } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { imagemenu } from '../staticData/ImagePath';
import { lblSize } from '../staticData/SizeStyle';

const App = ({ navigation, label, addClick, mb = 0 }) => {
  return <>
    <View style={{
      flexDirection: 'row',
      backgroundColor: '#fff',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 1,
      elevation: 5,
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      height: 50,
      marginBottom: mb
    }}>
      <TouchableOpacity style={{ width: 50 }} onPress={() => { navigation.openDrawer() }}>
        {imagemenu()}
      </TouchableOpacity>
      <View style={{ width: Dimensions.get('window').width - 100, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontSize: lblSize.labelSizeMd, color: colors_.color_lbl1 }}>{label}</Text>
      </View>
      <TouchableOpacity style={{ width: 50 }} onPress={() => { addClick() }}>
        <Text style={{ fontSize: lblSize.labelSizeMd, color: colors_.color_theme, }}>Ekle</Text>
      </TouchableOpacity>
    </View>
  </>
}

export default App;
