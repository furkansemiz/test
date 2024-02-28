import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { imagedots } from '../staticData/ImagePath';
import { lblSize } from '../staticData/SizeStyle';

const App = ({ label1, onClick,mb=0 }) => {

  const style_ = StyleSheet.create({
    touch: {
      width: 50,
      flexDirection:'row',
      justifyContent: 'flex-end',
      alignItems: 'center'
    },
    view: {
      marginBottom:mb,
      width: '100%',
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between'
    },
    label: {
      fontSize: lblSize.labelSizeSmX,
      color: colors_.color_white,
      fontWeight: 'bold',
      textAlign: 'left',
      color: colors_.color_lbl1
    }
  })

  return <>
    <View style={{ ...style_.view }}>
      <Text style={{ ...style_.label }}>{label1}</Text>
      <TouchableOpacity style={{ ...style_.touch }} onPress={() => onClick()}>
        {imagedots()}
      </TouchableOpacity>
    </View>
  </>
}

export default App;
