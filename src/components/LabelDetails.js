import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { imagedots } from '../staticData/ImagePath';

const App = ({ label1, onClick }) => {

  const style_ = StyleSheet.create({
    touch: {
      width: 50,
      justifyContent: 'center',
      alignItems: 'center'
    },
    view: {
      width: '90%',
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between'
    },
    label: {
      fontSize: 10,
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
