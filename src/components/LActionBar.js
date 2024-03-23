import React, { useMemo } from 'react';
import { Dimensions, Text, TouchableOpacity, View } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { imagemenu } from '../staticData/ImagePath';
import { lblSize } from '../staticData/SizeStyle';

const App = React.memo(({ navigation, label, addClick, mb = 0, add = true }) => {
  console.log("LActionbar re-render");
  return <View style={{
    flexDirection: 'row',
    backgroundColor: '#fff',
    // shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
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
    {<View style={{ width: Dimensions.get('window').width - (!add ? 50 : 100), justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ left: !add ? -20 : 0, fontSize: lblSize.labelSizeMd, color: colors_.color_lbl1 }}>{label}</Text>
    </View>}
    {add && <TouchableOpacity style={{ width: 50 }} onPress={() => { addClick() }}>
      <Text style={{ fontSize: lblSize.labelSizeMd, color: colors_.color_theme, }}>Ekle</Text>
    </TouchableOpacity>}
  </View>
})

export default App
