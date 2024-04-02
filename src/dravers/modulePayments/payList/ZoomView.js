import React from 'react';
import { View, Modal, ActivityIndicator, SafeAreaView} from 'react-native';
import { colors_ } from '../../../staticData/ColorStyle';
import BtnOne from "../../../components/BtnOne";
import ImageViewer from 'react-native-image-zoom-viewer';

const ModalZoom = ({ modalZoomView,dinamiklink, onClick }) => {
  return <Modal
    transparent={true}
    animationType="fade"
    visible={modalZoomView}
    onRequestClose={() => { }}>

    <SafeAreaView style={{ backgroundColor: 'white', width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>
      <View style={{ backgroundColor: 'white', width: '100%', height: '90%', justifyContent: 'center', alignItems: 'center' }}>
        <ImageViewer
          loadingRender={() => {
            return <>
              <ActivityIndicator size="large" color={colors_.color_theme} />
            </>
          }}
          imageUrls={[{ url: dinamiklink }]}
          onCancel={() => null}
          style={{ width: '100%', height: '100%', backgroundColor: 'white' }}
        />
      </View>

      <View style={{ width: '100%', height: '10%', justifyContent: 'center', alignItems: 'center' }}>
        <View style={{ width: '60%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>
          <BtnOne h={40} label={"Kapat"} onClick={() => { onClick() }}></BtnOne>
        </View>
      </View>

    </SafeAreaView>
  </Modal>
}

export default ModalZoom;


