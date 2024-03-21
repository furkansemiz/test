import React from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { imagedots } from '../staticData/ImagePath';
import { lblSize } from '../staticData/SizeStyle';

const App = ({ imageStatus = true, img, label1, onClick }) => {

  const style_ = StyleSheet.create({
    touch: {
      width: 30,
      justifyContent: 'center',
      alignItems: 'center'
    },
    view: {
      width: '100%',
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between'
    },
    label: {
      marginLeft: 5,
      fontSize: lblSize.labelSizeSmX,
      color: colors_.color_white,
      fontWeight: 'bold',
      textAlign: 'left',
      color: colors_.color_lbl1
    },
    viewParent: {
      width: Dimensions.get('window').width - 70,
      justifyContent: 'flex-start',
      alignItems: 'center',
      flexDirection: 'row'
    }
  })

  return <>
    <View style={{ ...style_.view, marginBottom: 10 }}>
      <View style={{ ...style_.viewParent }}>
        {img}
        <Text style={{ ...style_.label }}>{label1}</Text>
      </View>
      {imageStatus && <TouchableOpacity style={{ ...style_.touch }} onPress={() => onClick()}>
        {imagedots()}
      </TouchableOpacity>}
    </View>
  </>
}

export default App;
