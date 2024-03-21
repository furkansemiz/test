import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';
import { imagecheck, imageclose, imagedots } from '../staticData/ImagePath';
import { lblSize } from '../staticData/SizeStyle';

const App = ({disabled_=false, opacity_ = 1, label1, onClickYes, onClickNo }) => {

  const style_ = StyleSheet.create({
    touch: {
      width: 30,
      height: 30,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 5,
    },
    view: {
      marginBottom: 20,
      width: '100%',
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between'
    },
    label: {
      fontWeight: '500',
      opacity: 0.7,
      fontSize: lblSize.labelSizeSm,
      color: colors_.color_white,
      textAlign: 'left',
      color: colors_.color_lbl1
    },
    btnView: {
      width: 70,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  })

  return <>
    <View style={{ ...style_.view }}>
      <Text style={{ ...style_.label }}>{label1}</Text>
      <View style={{ ...style_.btnView, opacity: opacity_ }}>
        <TouchableOpacity disabled={disabled_} style={{ ...style_.touch, fontWeight: '500', borderColor: colors_.color_green, borderWidth: 0.7, backgroundColor: colors_.color_green2 }} onPress={() => onClickYes()}>
          {imagecheck()}
        </TouchableOpacity>
        <TouchableOpacity disabled={disabled_} style={{ ...style_.touch, fontWeight: '500',borderColor: colors_.color_orange, borderWidth: 0.7, backgroundColor: colors_.color_orange_light }} onPress={() => onClickNo()}>
          {imageclose()}
        </TouchableOpacity>
      </View>
    </View>
  </>
}

export default App;
