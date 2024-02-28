import React, { useEffect, useState } from 'react';
import { Modal, View, Image, AppState } from 'react-native';
import LActionBar from "../components/LActionBar";
import OdemelerTop from "../components/OdemelerTop";
import BtnTwo from "../components/BtnTwo";
import LabelNormal from "../components/LabelNormal";
import LabelDetails from "../components/LabelDetails";
import LabelDetailsImg from "../components/LabelDetailsImg";
import LabelNormalmg from "../components/LabelNormalmg";
import LabelOptionsBtn from "../components/LabelOptionsBtn";
import LCard from "../components/LCard";
import InputBoxNormal from "../components/InputBoxNormal";
import InputBoxSelection from "../components/InputBoxSelection";
import DropdownP from "../components/DropdownP";
import { dataPaymentMounth } from '../staticData/StaticVariableMethod';

import Prp from "../components/Prp";
import { drawerLabel } from '../staticData/tablesModel';
import { imageattach, imagecalendar, imagefirma } from '../staticData/ImagePath';
import { lang_ } from '../staticData/tr';
import { colors_ } from '../staticData/ColorStyle';

const App = ({ navigation }) => {

  const [toplabelStat, settoplabelStat] = useState([{ data: true }, { data: false }, { data: false }, { data: false }])
  const [loading_, setLoading] = useState(false)
  const [loadingSplash, setLoadingSplash] = useState(false)
  const [text, setText] = React.useState("");
  const [drop, setDrop] = React.useState("");

  const handleAppStateChange = (nextAppState) => {
    if (nextAppState === "active") {
      setLoadingSplash(true)
      setTimeout(() => {
        setLoadingSplash(false)
      }, 3000)
    }
  }

  useEffect(() => {

    AppState.addEventListener('change', handleAppStateChange);

    const subscribeFocus = navigation.addListener('focus', () => { })
    const subscribeBlur = navigation.addListener('blur', () => { })

    return () => {
      subscribeFocus()
      subscribeBlur()
    }

  }, [navigation])

  function topClick(params) {
    settoplabelStat((prevstate) => prevstate.filter((item, index) => {
      if (index === params) {
        item.data = true
      } else {
        item.data = false
      }
      return item
    }))

    switch (params) {
      case 0:
        console.log("Bekleyenlere git");
        break;
      case 1:
        console.log("Onaylananlara git");
        break;
      case 2:
        console.log("Reddedilenlere git");
        break;
      case 3:
        console.log("TAmamlananlara git");
        break;
    }
  }

  return <>
    <View style={{ width: '100%', height: '100%', justifyContent: 'flex-start', alignItems: 'center' }}>

      <LActionBar navigation={navigation} label={drawerLabel.OdemeListesi} addClick={() => { alert("ödeme ekle") }} />

      <OdemelerTop a_={toplabelStat[0].data} b_={toplabelStat[1].data} c_={toplabelStat[2].data} d_={toplabelStat[3].data} ca_={() => { topClick(0) }} cb_={() => { topClick(1) }} cc_={() => { topClick(2) }} cd_={() => { topClick(3) }} ></OdemelerTop>

      <View style={{ width: '100%', height: '100%', justifyContent: 'flex-start', alignItems: 'center', padding: 10 }}>


        <LCard>
          
          <BtnTwo label={"Detaylı Gör"} onClick={() => { alert('btn ok') }}></BtnTwo>

          <LabelNormal label1={"label1"}></LabelNormal>

          <LabelDetails label1={"label1"} onClick={() => { alert('details') }}></LabelDetails>

          <LabelDetailsImg img={imagefirma()} label1={"label1"} onClick={() => { alert('details') }}></LabelDetailsImg>

          <LabelNormalmg img={imagefirma()} label1={"label1"}></LabelNormalmg>

          <LabelOptionsBtn label1={"label1"} onClickYes={() => { alert('yes') }} onClickNo={() => { alert('yes') }} ></LabelOptionsBtn>

          <InputBoxNormal inputvalue={text} inputOct={(val) => { setText(val) }}></InputBoxNormal>

          <InputBoxSelection data={"Talep Tarihi Seç"} img={imagefirma()} onClick={() => { alert("ok") }}></InputBoxSelection>

          <InputBoxSelection data={"Talep Tarihi Seç"} img={imagecalendar()} onClick={() => { alert("ok") }}></InputBoxSelection>

          <InputBoxSelection data={"Talep Tarihi Seç"} img={imageattach()} onClick={() => { alert("ok") }}></InputBoxSelection>

          <DropdownP data={dataPaymentMounth} dropStyle={{ width: '100%' }} touchStyle={{ width: '100%' }} dropContainerStyle={{ width: '88%' }} onChange={(val) => { setDrop(val) }} />

        </LCard>
        
      </View>
    </View >

    {< Prp loading={loading_} txt={lang_.loading} />}

    {
      loadingSplash && <Modal
        transparent={true}
        animationType="fade"
        visible={loadingSplash}
        onRequestClose={() => { }}>
        <View style={{ backgroundColor: colors_.color_white, justifyContent: 'center', alignContent: 'center', alignItems: 'center', width: '100%', height: '100%' }}>
          <Image style={{ backgroundColor: colors_.color_transparent, resizeMode: 'stretch' }} source={require('../images/logo.png')} />
        </View>
      </Modal>
    }

  </>
}

export default App;
