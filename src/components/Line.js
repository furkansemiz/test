import React from 'react';
import { View } from 'react-native';

export const line = () => {
  
    const style_ = {
        width: '100%',
        marginBottom: 20,
        top: 10,
        opacity: 0.3,
        borderWidth: 0.2
    }

    return <>
        <View style={{ ...style_ }}></View>
    </>
}