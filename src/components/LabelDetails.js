import React from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { imagedots } from '../staticData/ImagePath';
import { lblSize } from '../staticData/SizeStyle';

const App = ({ imageStatus = true, color_ = colors_.color_lbl1, label1, onClick, mb = 0, img = imagedots() }) => {

  const style_ = StyleSheet.create({
    touch: {
      width: 30,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center'
    },
    view: {
      marginBottom: mb,
      width: '100%',
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between'
    },
    label: {
      fontSize: lblSize.labelSizeSmX,
      fontWeight: 'bold',
      textAlign: 'left',
      width: Dimensions.get('window').width - 75,
      color: color_
    }
  })

  return <>
    <View style={{ ...style_.view }}>
      <Text style={{ ...style_.label }}>{label1}</Text>
      {imageStatus && <TouchableOpacity style={{ ...style_.touch }} onPress={() => onClick()}>
        {img}
      </TouchableOpacity>}
    </View>
  </>
}

export default App;
