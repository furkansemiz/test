import React from 'react';
import { Divider } from 'react-native-paper';

export const line = () => {

    const style_ = {
        width: '100%',
        marginBottom: 20,
        top: 10
    }

    return <>
        <Divider bold={true} style={{ ...style_ }}></Divider>
    </>
}