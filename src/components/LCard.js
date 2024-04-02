import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";

const App = ({ children }) => {

    const cardShadow = StyleSheet.create({
        backgroundColor: 'white',
        shadowColor: 'rgba(0, 0, 0, 0.5)',
        elevation: 5,
        borderRadius: 10,
        padding: 10,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        marginBottom: 10,

    })

    return (
        <View style={{ ...cardShadow, overflow: 'hidden' }}>
            {
                children
            }
        </View>
    )
}


export default App
