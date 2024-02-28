import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors_ } from '../staticData/ColorStyle';

const App = ({ label1 }) => {

  const styleLabel = StyleSheet.create({
    fontSize: 12,
    textAlign: 'left',
    fontWeight: 'bold',
    color: colors_.color_black
  })

  const styleView = StyleSheet.create({
    width: '90%',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'flex-start'
  })

  return <>
    <View style={{ ...styleView }}>
      <Text style={{ ...styleLabel }}>{label1}</Text>
    </View>
  </>
}

export default App;
