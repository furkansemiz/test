import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { imagecheck, imageclose, imagedots } from '../staticData/ImagePath';

const App = ({ label1, onClickYes, onClickNo }) => {

  const style_ = StyleSheet.create({
    touch: {
      width: 30,
      height: 30,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 5,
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
      textAlign: 'left',
      color: colors_.color_lbl1
    },
    btnView: {
      width: 80,
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center'
    }
  })

  return <>
    <View style={{ ...style_.view }}>
      <Text style={{ ...style_.label }}>{label1}</Text>
      <View style={{ ...style_.btnView}}>
        <TouchableOpacity style={{ ...style_.touch, borderColor: colors_.color_green, borderWidth: 1, backgroundColor: colors_.color_yellow }} onPress={() => onClickYes()}>
          {imagecheck()}
        </TouchableOpacity>
        <TouchableOpacity style={{ ...style_.touch, borderColor: colors_.color_silver_bold, borderWidth: 1, backgroundColor: colors_.color_orange }} onPress={() => onClickNo()}>
          {imageclose()}
        </TouchableOpacity>
      </View>
    </View>
  </>
}

export default App;
