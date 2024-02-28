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
import { imageattach, imagecalendar, imagesearch } from '../staticData/ImagePath';
import LCard from "../components/LCard";
import LabelNormalTwo from "../components/LabelNormalTwo";
import LabelNormal from "../components/LabelNormal";
import LabelDetails from "../components/LabelDetails";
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
  const [search_, setSearch] = React.useState("");
  const [drop, setDrop] = React.useState("");
  const [input1, setinput1] = React.useState("");


  const [demodata, setdemodata] = useState([
    {
      id: 0,
      data1: "19.02.24 18:43",
      data2: "OLBA ENERJİ A.Ş.",
      data3: "Admin Hesap",
      data4: "Şirket adı",
      data5: "-",
    },
    {
      id: 1,
      data1: "19.02.24 18:43",
      data2: "OLBA ENERJİ A.Ş.",
      data3: "Admin Hesap",
      data4: "Şirket adı",
      data5: "-",
    },
    {
      id: 2,
      data1: "19.02.24 18:43",
      data2: "OLBA ENERJİ A.Ş.",
      data3: "Admin Hesap",
      data4: "Şirket adı",
      data5: "-",
    },
    {
      id: 3,
      data1: "19.02.24 18:43",
      data2: "OLBA ENERJİ A.Ş.",
      data3: "Admin Hesap",
      data4: "Şirket adı",
      data5: "-",
    },
    {
      id: 4,
      data1: "19.02.24 18:43",
      data2: "OLBA ENERJİ A.Ş.",
      data3: "Admin Hesap",
      data4: "Şirket adı",
      data5: "-",
    },
    {
      id: 5,
      data1: "19.02.24 18:43",
      data2: "OLBA ENERJİ A.Ş.",
      data3: "Admin Hesap",
      data4: "Şirket adı",
      data5: "-",
    }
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

      <LActionBar mb={10} navigation={navigation} label={drawerLabel.OdemeListesi} addClick={() => { setmodalAddData(true) }} />

      <OdemelerTop a_={toplabelStat[0].data} b_={toplabelStat[1].data} c_={toplabelStat[2].data} d_={toplabelStat[3].data} ca_={() => { topClick(0) }} cb_={() => { topClick(1) }} cc_={() => { topClick(2) }} cd_={() => { topClick(3) }} ></OdemelerTop>

      <View style={{ ...style_.viewParent }}>

        <InputBoxSearch  sc={false} img={imagesearch()} tag={"Arama Yap"} inputvalue={search_} inputOct={(val) => { setSearch(val) }}></InputBoxSearch>

        {
          demodata && <FlatList
            data={demodata}
            style={{ width: '100%', marginBottom: 80 }}
            renderItem={({ item, index }) => {
              return <>
                <LCard key={item.id}>

                  <LabelDetails label1={"Proje Adı"} onClick={() => { setmodalyesnoupdatedel(true) }}></LabelDetails>

                  {line()}

                  <LabelNormalTwo label1={"Talep Tarihi"} label2={demodata[0].data1} colors__={colors_.color_theme}></LabelNormalTwo>
                  <LabelNormalTwo label1={"Firma Adı"} label2={demodata[0].data2} colors__={colors_.color_theme}></LabelNormalTwo>
                  <LabelNormalTwo label1={"Oluşturan"} label2={demodata[0].data3} colors__={colors_.color_theme}></LabelNormalTwo>
                  <LabelNormalTwo label1={"Alacaklı"} label2={demodata[0].data4} colors__={colors_.color_theme}></LabelNormalTwo>
                  <LabelNormalTwo label1={"Açıklama"} label2={demodata[0].data5} colors__={colors_.color_theme}></LabelNormalTwo>

                  <View style={{ marginBottom: -10, marginRight: -20, width: '100%', flexDirection: 'row', justifyContent: 'flex-end' }}>
                    <BtnTwo label={"Detaylı Gör"} onClick={() => { setdetails(true) }}></BtnTwo>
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
      details && <Modal
        transparent={true}
        animationType="slide"
        visible={details}
        onRequestClose={() => { }}>
        <View style={{ backgroundColor: colors_.color_white, alignContent: 'center', alignItems: 'center', width: '100%', height: '100%' }}>

          <LActionBarDetails navigation={() => { setdetails(false) }} label={drawerLabel.Detay} />

          <View style={{ backgroundColor: colors_.color_white, alignContent: 'center', alignItems: 'center', padding: 10, width: '100%', height: '100%' }}>


            <LCard >
              <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text>Onaylama</Text>
                <View style={{ width: 60 }}>
                  <BtnOne h={30} label={"Seç"} onClick={() => {
                    setdetailsApply(true)
                  }}></BtnOne>
                </View>
              </View>
            </LCard>

            <ScrollView nestedScrollEnabled={true} scrollIndicatorInsets={{ right: 1 }} style={{ width: '100%' }}>

              {line()}

              <LabelDetails mb={10} label1={"Proje Adı"} onClick={() => { alert('details') }}></LabelDetails>

              <LabelNormalTwo label1={"Talep Tarihi"} label2={demodata[0].data1} colors__={colors_.color_theme}></LabelNormalTwo>
              <LabelNormalTwo label1={"Firma Adı"} label2={demodata[0].data2} colors__={colors_.color_theme}></LabelNormalTwo>
              <LabelNormalTwo label1={"Oluşturan"} label2={demodata[0].data3} colors__={colors_.color_theme}></LabelNormalTwo>
              <LabelNormalTwo label1={"Alacaklı"} label2={demodata[0].data4} colors__={colors_.color_theme}></LabelNormalTwo>
              <LabelNormalTwo label1={"Açıklama"} label2={demodata[0].data5} colors__={colors_.color_theme}></LabelNormalTwo>

              <LabelNormal label1={"Lorem ipsum dolor sit amet consectetur. Dolor aliquam vulputate nunc eleifend eu"} cb={colors_.color_theme} fw='normal' ></LabelNormal>

              {line()}

              <LabelNormal fontsize={14} mb={10} label1={"Ek Bilgiler"}></LabelNormal>

              <LabelNormalTwo label1={"Ödeme Türü"} label2={"Havale - Eft"} colors__={colors_.color_theme}></LabelNormalTwo>
              <LabelNormalTwo label1={"Masraf Departmanı"} label2={"Malzeme Alım Giderleri"} colors__={colors_.color_theme}></LabelNormalTwo>
              <LabelNormalTwo label1={"Masraf Merkezi"} label2={"Beton"} colors__={colors_.color_theme}></LabelNormalTwo>
              <LabelNormalTwo label1={"Ödeme Yapılacak Şahıs/Firma"} label2={"Şirket 1"} colors__={colors_.color_theme}></LabelNormalTwo>
              <LabelNormalTwo label1={"Hesap No/IBAN"} label2={"Garanti - TR00"} colors__={colors_.color_theme}></LabelNormalTwo>
              <LabelNormalTwo label1={"Ödeme Tutarı"} label2={"1.000,00TL"} colors__={colors_.color_theme}></LabelNormalTwo>

              <LabelNormal fontsize={12} mb={10} fw='normal' label1={"Ödeme Açıklaması"}></LabelNormal>

              <LabelNormal label1={"Lorem ipsum dolor sit amet consectetur. Dolor aliquam vulputate nunc eleifend eu"} cb={colors_.color_theme} fw='normal' ></LabelNormal>

            </ScrollView>


          </View>
        </View>
      </Modal>
    }

    {
      detailsApply && <Modal
        transparent={true}
        animationType="slide"
        visible={details}
        onRequestClose={() => { }}>
        <View style={{ backgroundColor: colors_.color_white, alignContent: 'center', alignItems: 'center', width: '100%', height: '100%' }}>

          <LActionBarDetails fw='bold' navigation={() => {
            // setdetails(false)
            setdetailsApply(false)
          }} label={drawerLabel.Onayla} />

          <View style={{ backgroundColor: colors_.color_white, alignContent: 'center', alignItems: 'center', padding: 10, width: '100%', height: '100%' }}>


            <View style={{ backgroundColor: colors_.color_white, alignContent: 'center', alignItems: 'center', paddingLeft: 10, paddingRight: 10, width: '100%', height: '100%' }}>

              <LabelOptionsBtn label1={"Şantiye"} onClickYes={() => alert('İşlem onaylanacak')} onClickNo={() => alert('İşlem reddedilecek')}></LabelOptionsBtn>

              <LabelNormalTwo mb={20} label1={"Teknik Ofis"} label2={"Onaylandı - Admin Hesap"} colors__={colors_.color_green}></LabelNormalTwo>

              <LabelNormalTwo mb={20} label1={"Satın Alma"} label2={"Reddedildi - Admin Hesap"} colors__={colors_.color_theme}></LabelNormalTwo>

              <LabelOptionsBtn label1={"Şantiye"} onClickYes={() => alert('İşlem onaylanacak')} onClickNo={() => alert('İşlem reddedilecek')}></LabelOptionsBtn>

              <LabelOptionsBtn label1={"Şantiye"} onClickYes={() => alert('İşlem onaylanacak')} onClickNo={() => alert('İşlem reddedilecek')}></LabelOptionsBtn>

              <LabelOptionsBtn label1={"Şantiye"} onClickYes={() => alert('İşlem onaylanacak')} onClickNo={() => alert('İşlem reddedilecek')}></LabelOptionsBtn>

              <BtnOne label={"Değişiklikleri Kaydet"} onClick={() => { alert('değişiklikler kaydedilecek') }}></BtnOne>

            </View>
          </View>
        </View>
      </Modal>
    }

    {
      modalAddData && <Modal
        transparent={true}
        animationType="slide"
        visible={modalAddData}
        onRequestClose={() => { }}>
        <View style={{ backgroundColor: colors_.color_white, alignContent: 'center', alignItems: 'center', width: '100%', height: '100%' }}>

          <LActionBarDetails fw='bold' navigation={() => { setmodalAddData(false) }} label={"Ödeme Ekle"} />

          <View style={{ backgroundColor: colors_.color_white, alignContent: 'center', alignItems: 'center', padding: 10, width: '100%', height: '100%' }}>

            <ScrollView nestedScrollEnabled={true} scrollIndicatorInsets={{ right: 1 }} style={{ width: '100%', marginBottom: 50 }}>

              <LabelNormal label1={"Genel Bilgiler"} fw='normal' fontsize={14} op={0.7} mb={10}></LabelNormal>

              <LabelNormal label1={"Evrak Türü"} fontsize={14} op={0.7} mb={10}></LabelNormal>

              <DropdownP mb={10} data={dataPaymentMounth} dropStyle={{ width: '100%' }} touchStyle={{ width: '100%' }} dropContainerStyle={{ width: '88%' }} onChange={(val) => { setDrop(val) }} />

              <LabelNormal label1={"Proje Adı"} fontsize={14} op={0.7} mb={10}></LabelNormal>

              <DropdownP mb={10} data={dataPaymentMounth} dropStyle={{ width: '100%' }} touchStyle={{ width: '100%' }} dropContainerStyle={{ width: '88%' }} onChange={(val) => { setDrop(val) }} />

              <LabelNormal label1={"Proje Kodu"} fontsize={14} op={0.7} mb={10}></LabelNormal>

              <DropdownP mb={10} data={dataPaymentMounth} dropStyle={{ width: '100%' }} touchStyle={{ width: '100%' }} dropContainerStyle={{ width: '88%' }} onChange={(val) => { setDrop(val) }} />

              <LabelNormal label1={"Talep Tarihi"} fontsize={14} op={0.7} mb={10}></LabelNormal>

              <DropdownP img={imagecalendar({ width: 30, height: 30 })} mb={10} data={dataPaymentMounth} dropStyle={{ width: '100%' }} touchStyle={{ width: '100%' }} dropContainerStyle={{ width: '88%' }} onChange={(val) => { setDrop(val) }} />

              <LabelNormal label1={"Şantiye Şefi"} fontsize={14} op={0.7} mb={10}></LabelNormal>

              <DropdownP mb={10} data={dataPaymentMounth} dropStyle={{ width: '100%' }} touchStyle={{ width: '100%' }} dropContainerStyle={{ width: '88%' }} onChange={(val) => { setDrop(val) }} />

              <LabelNormal label1={"Talep Oluşturan"} fontsize={14} op={0.7} mb={10}></LabelNormal>

              <DropdownP mb={10} data={dataPaymentMounth} dropStyle={{ width: '100%' }} touchStyle={{ width: '100%' }} dropContainerStyle={{ width: '88%' }} onChange={(val) => { setDrop(val) }} />

              <LabelNormal label1={"Dosya Yükle"} fontsize={14} op={0.7} mb={10}></LabelNormal>

              <DropdownP img={imageattach({ width: 30, height: 30 })} mb={10} data={dataPaymentMounth} dropStyle={{ width: '100%' }} touchStyle={{ width: '100%' }} dropContainerStyle={{ width: '88%' }} onChange={(val) => { setDrop(val) }} />

              {line()}

              <LabelNormal label1={"Ödeme Bilgileri"} fw='normal' fontsize={14} op={0.7} mb={10}></LabelNormal>

              <LabelNormal label1={"Ödeme Türü"} fontsize={14} op={0.7} mb={10}></LabelNormal>

              <DropdownP mb={10} data={dataPaymentMounth} dropStyle={{ width: '100%' }} touchStyle={{ width: '100%' }} dropContainerStyle={{ width: '88%' }} onChange={(val) => { setDrop(val) }} />

              <LabelNormal label1={"Masraf Departmanı"} fontsize={14} op={0.7} mb={10}></LabelNormal>

              <DropdownP mb={10} data={dataPaymentMounth} dropStyle={{ width: '100%' }} touchStyle={{ width: '100%' }} dropContainerStyle={{ width: '88%' }} onChange={(val) => { setDrop(val) }} />

              <LabelNormal label1={"Masraf Merkezi"} fontsize={14} op={0.7} mb={10}></LabelNormal>

              <DropdownP mb={10} data={dataPaymentMounth} dropStyle={{ width: '100%' }} touchStyle={{ width: '100%' }} dropContainerStyle={{ width: '88%' }} onChange={(val) => { setDrop(val) }} />

              <InputBoxNormal label={"Ödeme Yapılacak Şahıs Firma"} inputOct={(val) => { setinput1(val) }} inputvalue={input1}></InputBoxNormal>

              <InputBoxNormal label={"Banka Adı"} inputOct={(val) => { setinput1(val) }} inputvalue={input1}></InputBoxNormal>

              <InputBoxNormal label={"IBAN"} inputOct={(val) => { setinput1(val) }} inputvalue={input1}></InputBoxNormal>

              <InputBoxNormal label={"Ödeme Tutarı"} inputOct={(val) => { setinput1(val) }} inputvalue={input1}></InputBoxNormal>

              <InputBoxNormal label={"Açıklama"} inputOct={(val) => { setinput1(val) }} inputvalue={input1}></InputBoxNormal>

              <View style={{ width: '100%', justifyContent: 'center', alignItems: 'center', marginBottom: 50, top: 10 }}>
                <View style={{ width: '95%', justifyContent: 'center', alignItems: 'center' }}>
                  <BtnOne h={40} label={"Ödemeyi Ekle"} onClick={() => {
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
      btnYes={() => {
        setmodalyesno(false)
        setTimeout(() => {

        }, 200);
      }}></ModalYesNo>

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
  viewContainer: {
    width: '100%', height: '100%', justifyContent: 'flex-start', alignItems: 'center'
  }
})
export default App;
