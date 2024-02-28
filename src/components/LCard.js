import React from "react";
import { View ,StyleSheet} from "react-native";

const App = ({ children }) => {

    const cardShadow = StyleSheet.create({
        backgroundColor: '#fff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 1,
        elevation: 5,
        borderRadius: 10,
        padding: 10,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%'
    })

    return <>
        <View style={{ ...cardShadow }}>
            {
                children
            }
        </View>
    </>
}


export default App
