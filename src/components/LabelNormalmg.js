import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { imagedots } from '../staticData/ImagePath';
import { lblSize } from '../staticData/SizeStyle';

const App = ({ img, label1 }) => {

  const style_ = StyleSheet.create({
    touch: {
      width: 50,
      justifyContent: 'center',
      alignItems: 'center'
    },
    view: {
      marginBottom:10,
      width: '100%',
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between'
    },
    label: {
      marginLeft:5,
      fontSize: lblSize.labelSizeSm,
      color: colors_.color_white,
      fontWeight: 'bold',
      textAlign: 'left',
      color: colors_.color_lbl1
    },
    viewParent:{
      width:'100%',
      justifyContent:'flex-start',
      alignItems:'center',
      flexDirection:'row'
    }
  })

  return <>
    <View style={{ ...style_.view }}>
      <View style={{...style_.viewParent}}>
        {img}
        <Text style={{ ...style_.label }}>{label1}</Text>
      </View>
    </View>
  </>
}

export default App;
