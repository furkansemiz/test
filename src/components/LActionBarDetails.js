import React from 'react';
import { Dimensions, Text, TouchableOpacity, View } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { imageback2, imagedel2 } from '../staticData/ImagePath';
import { lblSize } from '../staticData/SizeStyle';

const App = ({ editMode = false, navigation, label, fw = 'normal', delClick }) => {
  return <View style={{
    flexDirection: 'row',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    elevation: 5,
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    height: 50,
    paddingLeft: 10,
    borderBottomColor: 'black',
    borderBottomWidth: 0.2,
  }}>
    <TouchableOpacity style={{ width: 30 }} onPress={() => { navigation() }}>
      {imageback2()}
    </TouchableOpacity>
    <View style={{ width: Dimensions.get('window').width - (editMode ? 80 : 30), paddingRight: editMode ? 15 : 50, justifyContent: 'center', alignItems: 'center' }} onPress={() => { navigation.openDrawer() }}>
      <Text style={{ fontSize: lblSize.labelSizeMd, color: colors_.color_lbl1, fontWeight: fw }}>{label}</Text>
    </View>
    {
      editMode && <TouchableOpacity style={{ paddingRight: 10 }} onPress={() => { delClick() }}>
        {imagedel2()}
      </TouchableOpacity>
    }
  </View >
}

export default App;
