import React, { useCallback, useEffect } from 'react';
import { SafeAreaView } from 'react-native';
import { Button } from 'react-native-paper';
import { PERMISSIONS, RESULTS, requestMultiple } from 'react-native-permissions';
import DocumentPicker, { types } from 'react-native-document-picker'

const App = ({ navigation }) => {

  useEffect(() => {
    // handleDocumentSelection()
  }, [])

  const handleDocumentSelection = useCallback(async () => {
    try {

      const statuses = await requestMultiple([PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE])

      if (statuses[PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE] === RESULTS.GRANTED) { getfileselect() }

    } catch (err) {
      console.warn(err);
    }
  }, []);

  async function getfileselect() {
    const response = await DocumentPicker.pick({
      presentationStyle: 'fullScreen',
      type: [types.allFiles],
      allowMultiSelection: true,
      copyTo: 'documentDirectory',
      copyToCacheDirectory: false
    })

    console.log("response : ", response);
  }

  return <SafeAreaView style={{ width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>
    <Button onPress={handleDocumentSelection}>
      File Chosee
    </Button>
  </SafeAreaView>
}

export default App;


