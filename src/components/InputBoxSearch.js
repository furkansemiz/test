
import React from "react";
import { Image, View } from "react-native";
import { TextInput } from 'react-native-paper';
import { colors_ } from "../staticData/ColorStyle";
import { imagesearch } from "../staticData/ImagePath";

const App = React.memo(({ searchFunc, searchParamA, searchValue, sc = false, img = true }) => {
  console.log("search re-render");
  return <>
    <View style={{ width: '100%', height: 50, flexDirection: 'row', marginBottom: 10, justifyContent: 'space-between' }}>
      <TextInput
        style={{ backgroundColor: colors_.color_white, paddingLeft: 20, width: '100%', }}
        mode='outlined'
        secureTextEntry={sc}
        label={searchParamA}
        value={searchValue}
        placeholder={searchParamA}
        textColor={colors_.color_label_silver}
        activeOutlineColor={colors_.color_black}
        outlineStyle={{ borderRadius: 5, borderColor: colors_.color_label_silver, borderWidth: 1, opacity: 0.5 }}
        onChangeText={(text) => searchFunc(text)}/>

      <View style={{ left: 10, top: 5, position: 'absolute', height: 50, justifyContent: 'flex-start', alignItems: 'center', flexDirection: 'row' }}>
        {img && <Image style={{
          width: 18,
          height: 18,
          tintColor: colors_.color_black
        }} resizeMode='contain' source={require('../images/search.png')}></Image>}
      </View>
    </View>
  </>
})
export default App
