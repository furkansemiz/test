import React from 'react';
import { Dimensions, Text, TouchableOpacity, View } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { imageback, imageback2, imagedel, imagedel2, imagemenu } from '../staticData/ImagePath';
import { lblSize } from '../staticData/SizeStyle';

const App = ({ editMode = false, navigation, label, fw = 'normal', delClick }) => {
  return <>
    {/* width: '100%', borderBottomWidth: 1,marginBottom:10, height: 50, justifyContent: 'space-between', alignItems: 'center', flexDirection: 'row' */}
    <View style={{
      flexDirection: 'row',
      backgroundColor: '#fff',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 1,
      elevation: 5,
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
      height: 50,
      paddingLeft: 10,
      marginBottom: 10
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
  </>
}

export default App;
