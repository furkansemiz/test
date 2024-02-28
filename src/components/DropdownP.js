import React from "react";
import { StyleSheet, TouchableOpacity, View } from 'react-native'
import ModalDropdown from 'react-native-modal-dropdown';
import { colors_ } from "../staticData/ColorStyle";
import { imageup } from "../staticData/ImagePath";
import { lblSize } from "../staticData/SizeStyle";

const App = ({ mb = 0, img = imageup({ width: 30, height: 30 }), data, onChange, dropStyle, touchStyle, dropContainerStyle }) => {

    return <>
        <TouchableOpacity style={{ ...style_.touchable, ...touchStyle, marginBottom: mb, justifyContent: 'flex-end' }}>

            <View style={{ position: 'absolute', paddingRight: 10 }}>
                {img}
            </View>

            <ModalDropdown
                options={data}
                defaultValue={data[0]}
                style={{ ...dropStyle }}
                textStyle={{ ...style_.text }}
                dropdownStyle={{ ...dropContainerStyle }}
                dropdownTextStyle={{ ...style_.dropdownText }}
                onSelect={(index, value) => { onChange(index, value) }} />

        </TouchableOpacity>
    </>
}

const style_ = StyleSheet.create({
    touchable: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderRadius: 5, borderColor: colors_.color_silver_bold, borderWidth: 1, height: 35 },
    text: { left: 10, fontSize: lblSize.labelSizeMd, color: colors_.color_label_silver, },
    dropdownText: { fontSize: lblSize.labelSizeSmX, color: colors_.color_label_silver },

})
export default App