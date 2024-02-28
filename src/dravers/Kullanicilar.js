import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import LActionBar from "../components/LActionBar";

import Prp from "../components/Prp";
import { drawerLabel } from '../staticData/tablesModel';
import { lang_ } from '../staticData/tr';

const App = ({ navigation }) => {

  const [loading_, setLoading] = useState(false)

  useEffect(() => {

    const subscribeFocus = navigation.addListener('focus', () => { })
    const subscribeBlur = navigation.addListener('blur', () => { })

    return () => {
      subscribeFocus()
      subscribeBlur()
    }

  }, [navigation])



  return <>
    <View style={{ width: '100%', height: '100%', justifyContent: 'flex-start', alignItems: 'center' }}>

      <LActionBar navigation={navigation} label={drawerLabel.Kullanicilar} addClick={() => { alert("ödeme ekle") }} />

      <Text>Kullanıcılar</Text>
      
    </View >

    {< Prp loading={loading_} txt={lang_.loading} />}

  </>
}

export default App;
