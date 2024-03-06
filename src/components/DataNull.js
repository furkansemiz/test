import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

import LCard from "./LCard";

const Prp = () => {
  return <>
    <View style={styles.container}>
      <LCard>
        <View style={{ width: '100%', height: 100, justifyContent: 'center', alignItems: 'center' }}>
          <Text>
            KAYIT BULUNAMADI
          </Text>
        </View>
      </LCard>
    </View>
  </>
}

const styles = StyleSheet.create({
  container: {

    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  }
});

export default Prp;


