import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, AppState, FlatList, Modal, ScrollView } from 'react-native';
import LActionBar from "../components/LActionBar";
import LActionBarDetails from "../components/LActionBarDetails";

import Prp from "../components/Prp";
import { drawerLabel } from '../staticData/tablesModel';
import { lang_ } from '../staticData/tr';
import { useSelector } from 'react-redux';
import OdemelerTop from "../components/OdemelerTop";
import InputBoxSearch from "../components/InputBoxSearch";
import { imageattach, imagecalendar, imagefirma, imagekullanici, imagesantiye, imagesearch } from '../staticData/ImagePath';
import LCard from "../components/LCard";
import LabelNormalTwo from "../components/LabelNormalTwo";
import LabelNormal from "../components/LabelNormal";
import LabelDetails from "../components/LabelDetails";
import LabelDetailsImg from "../components/LabelDetailsImg";

import BtnTwo from "../components/BtnTwo";
import BtnOne from "../components/BtnOne";
import LabelOptionsBtn from "../components/LabelOptionsBtn";
import ModalYesNo from "../components/ModalYesNo";
import ModalUpdDel from "../components/ModalUpdDel";
import ModalAlert from "../components/ModalAlert";
import DropdownP from "../components/DropdownP";
import InputBoxNormal from "../components/InputBoxNormal";

import { dataPaymentMounth } from '../staticData/StaticVariableMethod';

import { colors_ } from '../staticData/ColorStyle';
import { line } from '../components/Line';
import { Image } from 'react-native';

const App = ({ navigation }) => {

  const { usersR } = useSelector(state => state.usersR);
  const [loading_, setLoading] = useState(false)

  const [toplabelStat, settoplabelStat] = useState([{ data: true }, { data: false }, { data: false }, { data: false }])
  const [loadingSplash, setLoadingSplash] = useState(false)

  const [details, setdetails] = useState(false)
  const [detailsApply, setdetailsApply] = useState(false)

  const [modalyesno, setmodalyesno] = useState(false)
  const [modalyesnoupdatedel, setmodalyesnoupdatedel] = useState(false)
  const [modalalert, setmodalalert] = useState(false)
  const [modalAddData, setmodalAddData] = useState(false)
  const [modalEditMode, setmodalEditMode] = useState(false)

  const [search_, setSearch] = React.useState("");
  const [drop, setDrop] = React.useState("");
  const [input1, setinput1] = React.useState("");


  const [demodata, setdemodata] = useState([
    {
      id: 0,
      data1: "ALP İNŞAAT SANAYİ VE TİC",
      data2: "Şantiye Adı",
      data3: "İntanbul",
      data4: "Proje Kodu",
    },
    {
      id: 1,
      data1: "ALP İNŞAAT SANAYİ VE TİC",
      data2: "Şantiye Adı",
      data3: "İntanbul",
      data4: "Proje Kodu",
    },
    {
      id: 2,
      data1: "ALP İNŞAAT SANAYİ VE TİC",
      data2: "Şantiye Adı",
      data3: "İntanbul",
      data4: "Proje Kodu",
    },
    {
      id: 3,
      data1: "ALP İNŞAAT SANAYİ VE TİC",
      data2: "Şantiye Adı",
      data3: "İntanbul",
      data4: "Proje Kodu",
    },
    {
      id: 4,
      data1: "ALP İNŞAAT SANAYİ VE TİC",
      data2: "Şantiye Adı",
      data3: "İntanbul",
      data4: "Proje Kodu",
    },
    {
      id: 5,
      data1: "ALP İNŞAAT SANAYİ VE TİC",
      data2: "Şantiye Adı",
      data3: "İntanbul",
      data4: "Proje Kodu",
    },
    {
      id: 6,
      data1: "ALP İNŞAAT SANAYİ VE TİC",
      data2: "Şantiye Adı",
      data3: "İntanbul",
      data4: "Proje Kodu",
    },
  ])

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
        console.log("Tamamlananlara git");
        break;
    }
  }

  return <>
    <View style={{ ...style_.viewContainer }}>

      <LActionBar navigation={navigation} label={drawerLabel.Santiyeler} addClick={() => {
        setmodalEditMode(false)
        setmodalAddData(true)
      }} />

      <View style={{ ...style_.viewParent }}>

        <InputBoxSearch sc={false} img={imagesearch()} tag={"Şantiye Ara"} inputvalue={search_} inputOct={(val) => { setSearch(val) }}></InputBoxSearch>

        {
          demodata && <FlatList
            data={demodata}
            style={{ width: '100%', marginBottom: 50 }}
            renderItem={({ item, index }) => {
              return <>
                <LCard key={item.id}>

                  <LabelDetailsImg img={imagesantiye()} label1={"Şantiye Bilgileri"} onClick={() => {
                    setmodalEditMode(true)
                    setmodalyesnoupdatedel(true)
                  }}></LabelDetailsImg>

                  <View style={{ width: '85%' }}>
                    <LabelNormalTwo label1={"Firma Adı"} label2={demodata[0].data1} colors__={colors_.color_theme}></LabelNormalTwo>
                    <LabelNormalTwo label1={"Şantiye Adı"} label2={demodata[0].data2} colors__={colors_.color_theme}></LabelNormalTwo>
                    <LabelNormalTwo label1={"Şehir"} label2={demodata[0].data3} colors__={colors_.color_theme}></LabelNormalTwo>
                    <LabelNormalTwo label1={"Proje Kodu"} label2={demodata[0].data4} colors__={colors_.color_theme}></LabelNormalTwo>
                  </View>

                </LCard>
              </>
            }}
            keyExtractor={item => item.id}
            ListHeaderComponent={() => <></>}
            ListFooterComponent={() => <></>}
          />
        }

      </View>

    </View >

    {
      modalAddData && <Modal
        transparent={true}
        animationType="slide"
        visible={modalAddData}
        onRequestClose={() => { }}>
        <View style={{ ...style_.viewContainerModal }}>

          <LActionBarDetails
            editMode={modalEditMode}
            fw='bold'
            navigation={() => { setmodalAddData(false) }}
            delClick={() => { setmodalyesno(true) }}
            label={modalEditMode ? "Şantiye Düzenle" : "Şantiye Ekle"} />

          <View style={{ ...style_.viewParentModal }}>

            <ScrollView nestedScrollEnabled={true} scrollIndicatorInsets={{ right: 1 }} style={{ width: '100%', marginBottom: 50 }}>

              <LabelNormal label1={"Şantiye Bilgileri"} fw='normal' fontsize={14} op={0.7} mb={10}></LabelNormal>

              <LabelNormal label1={"Firma"} fontsize={14} op={0.7} mb={10}></LabelNormal>

              <DropdownP mb={10} data={dataPaymentMounth} dropStyle={{ width: '100%' }} touchStyle={{ width: '100%' }} dropContainerStyle={{ width: '88%' }} onChange={(val) => { setDrop(val) }} />

              <InputBoxNormal label={"Şantiye Adı"} inputOct={(val) => { setinput1(val) }} inputvalue={input1}></InputBoxNormal>

              <LabelNormal label1={"Şehir"} fontsize={14} op={0.7} mb={10}></LabelNormal>

              <DropdownP mb={10} data={dataPaymentMounth} dropStyle={{ width: '100%' }} touchStyle={{ width: '100%' }} dropContainerStyle={{ width: '88%' }} onChange={(val) => { setDrop(val) }} />

              <InputBoxNormal label={"Proje Kodu"} inputOct={(val) => { setinput1(val) }} inputvalue={input1}></InputBoxNormal>


              <View style={{ width: '100%', justifyContent: 'center', alignItems: 'center', marginBottom: 50, top: 10 }}>
                <View style={{ width: '95%', justifyContent: 'center', alignItems: 'center' }}>
                  <BtnOne h={40} label={modalEditMode ? "Şantiye Düzenle" : "Şantiye Ekle"} onClick={() => {
                    setmodalAddData(false)
                  }}></BtnOne>
                </View>
              </View>

            </ScrollView>

          </View>

        </View>
      </Modal>
    }

    <ModalUpdDel
      loading={modalyesnoupdatedel}
      btnUpdate={() => {
        setmodalyesnoupdatedel(false)
        setTimeout(() => {
          setmodalAddData(true)
        }, 200);
      }}
      btnDelete={() => {
        setmodalyesnoupdatedel(false)
        setTimeout(() => {
          setmodalyesno(true)
        }, 200);
      }}
      btnCancel={() => { setmodalyesnoupdatedel(false) }} ></ModalUpdDel>

    <ModalYesNo
      loading={modalyesno}
      btnNo={() => { setmodalyesno(false) }}
      btnYes={() => { setmodalyesno(false) }}></ModalYesNo>

    <ModalAlert loading={modalalert} label1={"Bu bilr uyarı mesajıdır...."} btnOk={() => { setmodalalert(false) }}></ModalAlert>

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

const style_ = StyleSheet.create({
  viewParent: {
    width: '100%', height: '100%', justifyContent: 'flex-start', alignItems: 'center', padding: 10
  },
  viewParentModal: { backgroundColor: colors_.color_white, alignContent: 'center', alignItems: 'center', padding: 10, width: '100%', height: '100%' },
  viewContainer: {
    width: '100%', height: '100%', justifyContent: 'flex-start', alignItems: 'center'
  },
  viewContainerModal: { backgroundColor: colors_.color_white, alignContent: 'center', alignItems: 'center', width: '100%', height: '100%' }
})
export default App;
