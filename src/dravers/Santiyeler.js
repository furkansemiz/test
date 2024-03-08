import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, Modal, ScrollView, Platform, Dimensions, RefreshControl } from 'react-native';
import LActionBar from "../components/LActionBar";
import LActionBarDetails from "../components/LActionBarDetails";

import Prp from "../components/Prp";
import { drawerLabel } from '../staticData/tablesModel';
import { lang_ } from '../staticData/tr';
import { useSelector } from 'react-redux';
import InputBoxSearch from "../components/InputBoxSearch";
import { imagesantiye, imagesearch } from '../staticData/ImagePath';
import LCard from "../components/LCard";
import LabelNormalTwo from "../components/LabelNormalTwo";
import LabelNormal from "../components/LabelNormal";
import LabelDetailsImg from "../components/LabelDetailsImg";
import DataNull from "../components/DataNull";

import BtnOne from "../components/BtnOne";
import ModalYesNo from "../components/ModalYesNo";
import ModalUpdDel from "../components/ModalUpdDel";
import ModalAlert from "../components/ModalAlert";
import DropdownP from "../components/DropdownP";
import InputBoxNormal from "../components/InputBoxNormal";

import { colors_ } from '../staticData/ColorStyle';
import { compBorder, compOpacity, lblSize } from '../staticData/SizeStyle';
import { getFieldId, getFieldName, getObjectToArray, getSantiyeAll, setDellGlobal, setSantiyeAdd } from '../config/ApiHelper';
import { columns } from '../config/ApiTablesCol';
import { urls } from '../config/ApiUrl';
import { searchStateMulti, strParser, user_token } from '../staticData/StaticVariableMethod';

const App = ({ navigation }) => {

  const { usersR } = useSelector(state => state.usersR);
  const { usersToken } = useSelector(state => state.usersToken);

  const [loading_, setLoading] = useState(false)
  const [modalyesno, setmodalyesno] = useState(false)
  const [modalyesnoupdatedel, setmodalyesnoupdatedel] = useState(false)
  const [modalalert, setmodalalert] = useState(false)
  const [modalalertmsg, setmodalalertmsg] = useState("")
  const [modalAddData, setmodalAddData] = useState(false)
  const [modalEditMode, setmodalEditMode] = useState(false)

  const [search, setSearch] = useState('');
  const [filteredDataSource, setFilteredDataSource] = useState([]);

  const [firmaName, setFirmaName] = React.useState("");
  const [sehirName, setSehirName] = React.useState("");

  const [santiyeler, setSantiyeler] = useState([])
  const [firmalar, setFirmalar] = useState([])
  const [santiyeName, setSantiyeName] = React.useState("");
  const [sehirler, setSehirler] = useState([])
  const [projeKodu, setProjeKodu] = useState("")
  const [dinamikData, setDinamikData] = useState([])

  useEffect(() => {
    const subscribeFocus = navigation.addListener('focus', async () => {
      setLoading(true)
      getSantiyeAll_()
    })
    const subscribeBlur = navigation.addListener('blur', () => {
      setSantiyeName("")
      setFirmalar([])
      setSehirler([])
      setSantiyeler([])
      setProjeKodu("")
      setFirmaName("")
      setSehirName("")
      stateClear()
    })
    return () => {
      subscribeFocus()
      subscribeBlur()
    }
  }, [navigation])

  function stateClear() {
    setSantiyeName("")
    setProjeKodu("")
    setFirmaName("")
    setSehirName("")
  }

  async function getSantiyeAll_() {
    const resp = await getSantiyeAll()
    setFirmalar(resp[0])
    setSehirler(resp[1])
    setSantiyeler(resp[2])
    setFilteredDataSource(resp[2])
    stateClear()
    setLoading(false)
    setRefreshing(false)
  }

  async function santiyeAdd(firmaName, santiyeName, sehirName, projeKodu, edit) {
    
    if (firmaName === "" || santiyeName === "" || sehirName === "" || projeKodu === "") {
      setmodalalertmsg("Formda boş değer olamaz.")
      setmodalalert(true)
      return
    }
    
    setmodalAddData(false)
    setLoading(true)

    const resp = await setSantiyeAdd(usersToken, user_token(usersR), getFieldId(firmalar, firmaName, columns.firma_ad), santiyeName, sehirName, projeKodu, !edit ? urls.santiye_ekle : urls.santiye_duzenle + dinamikData[columns.id])

    if (Number(resp[columns.sonuc]) === 1) {
      stateClear()
      getSantiyeAll_()
    } else {
      return { apiStatus: 0 }
    }
  }

  async function santiyeDel(item) {
    stateClear()
    setLoading(true)
    const resp = await setDellGlobal(usersToken, user_token(usersR), urls.santiye_sil + item[columns.id])
    if (Number(resp[columns.sonuc]) === 1) {
      getSantiyeAll_()
    } else {
      return { apiStatus: 0 }
    }
  }

  const [refreshing, setRefreshing] = useState(false); // Yenileme durumu

  const onRefresh = () => {
    setFilteredDataSource(() => {
      return []
    })
    setRefreshing(true)
    setTimeout(() => {
      getSantiyeAll_()
    }, 2000)
  };


  return <View style={{ ...style_.viewContainer }}>


    <LActionBar navigation={navigation} label={drawerLabel.Santiyeler} addClick={() => {
      setmodalEditMode(false)
      setmodalAddData(true)
    }} />

    <View style={{ ...style_.viewParent }}>


      {!loading_ && filteredDataSource.length === 0 && !refreshing && <DataNull />}

      <InputBoxSearch
        searchParamA={"Şantiye Ara"}
        searchValue={search} searchFunc={(text) => {
          const { data_, text_ } = searchStateMulti(text, columns.santiye_ad, columns.sehir, santiyeler)
          setFilteredDataSource(data_)
          setSearch(text_)
        }}
        sc={false}
        img={imagesearch()} />

      {
        filteredDataSource && <FlatList
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
            />
          }
          data={filteredDataSource}
          style={{ width: '100%', marginBottom: 40 }}
          renderItem={({ item }) => {
            return <>
              <LCard key={item.id}>

                <LabelDetailsImg img={imagesantiye()} label1={"Şantiye Bilgileri"} onClick={() => {
                  setDinamikData(item)
                  setmodalyesnoupdatedel(true)
                }}></LabelDetailsImg>

                <View style={{ width: Dimensions.get('window').width - 40 }}>
                  <LabelNormalTwo label1={"Firma Adı"} label2={strParser(getFieldName(firmalar, item[columns.firma_id], columns.firma_ad), 30)} colors__={colors_.color_theme}></LabelNormalTwo>
                  <LabelNormalTwo label1={"Şantiye Adı"} label2={strParser(item[columns.santiye_ad], 30)} colors__={colors_.color_theme}></LabelNormalTwo>
                  <LabelNormalTwo label1={"Şehir"} label2={strParser(item[columns.sehir], 30)} colors__={colors_.color_theme}></LabelNormalTwo>
                  <LabelNormalTwo label1={"Proje Kodu"} label2={strParser(item[columns.proje_kodu], 30)} colors__={colors_.color_theme}></LabelNormalTwo>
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

    {loading_ && < Prp txt={lang_.loading} />}

    <Modal
      transparent={true}
      animationType="slide"
      visible={modalAddData}
      onRequestClose={() => { }}>
      <View style={{ ...style_.viewContainer, height: Platform.OS === 'ios' ? Dimensions.get('window').height - 80 : '100%', top: Platform.OS === 'ios' ? 50 : 0 }}>

        <LActionBarDetails
          editMode={modalEditMode}
          fw='bold'
          navigation={() => {
            stateClear()
            setmodalAddData(false)
          }}
          delClick={() => {
            setmodalAddData(() => {
              setmodalyesno(true)
              return false
            })
          }}
          label={modalEditMode ? "Şantiye Düzenle" : "Şantiye Ekle"} />

        <View style={{ ...style_.viewParentModal }}>

          <ScrollView nestedScrollEnabled={true} scrollIndicatorInsets={{ right: 1 }} style={{ width: '100%', marginBottom: 50 }}>

            <LabelNormal label1={"Şantiye Bilgileri"} fw='normal' fontsize={lblSize.labelSizeSmX} op={compOpacity.opac} mb={compBorder.mrgBottomComplete}></LabelNormal>

            <LabelNormal label1={"Firma"} fontsize={lblSize.labelSizeSmX} op={compOpacity.opac} mb={compBorder.mrgBottomComplete}></LabelNormal>

            <DropdownP dataDefauld={!modalEditMode ? "Firma Seçiniz" : getFieldName(firmalar, dinamikData[columns.firma_id], columns.firma_ad)} mb={compBorder.mrgBottomComplete} data={getObjectToArray(firmalar, columns.firma_ad)} onChange={(index, val) => { setFirmaName(val) }} />

            <InputBoxNormal label={"Şantiye Adı"} inputOct={(val) => { setSantiyeName(val) }} inputvalue={santiyeName}></InputBoxNormal>

            <LabelNormal label1={"Şehir"} fontsize={lblSize.labelSizeSmX} op={compOpacity.opac} mb={compBorder.mrgBottomComplete}></LabelNormal>

            <DropdownP dataDefauld={!modalEditMode ? "Şehir Seçiniz" : dinamikData[columns.sehir]} mb={compBorder.mrgBottomComplete} data={getObjectToArray(sehirler)} onChange={(index, val) => { setSehirName(val) }} />

            <InputBoxNormal label={"Proje Kodu"} inputOct={(val) => { setProjeKodu(val) }} inputvalue={projeKodu}></InputBoxNormal>

            <View style={{ width: '100%', justifyContent: 'center', alignItems: 'center', marginBottom: 50, top: 10 }}>
              <View style={{ width: '95%', justifyContent: 'center', alignItems: 'center' }}>
                <BtnOne h={40} label={modalEditMode ? "Şantiye Düzenle" : "Şantiye Ekle"} onClick={() => {
                  santiyeAdd(firmaName, santiyeName, sehirName, projeKodu, modalEditMode)
                }}></BtnOne>
              </View>
            </View>

          </ScrollView>

        </View>

      </View>

      <ModalAlert loading={modalalert} label1={modalalertmsg} btnOk={() => { setmodalalert(false) }}></ModalAlert>

    </Modal>

    <ModalUpdDel
      loading={modalyesnoupdatedel}
      btnUpdate={() => {
        setmodalyesnoupdatedel(() => {
          setFirmaName(getFieldName(firmalar, dinamikData[columns.firma_id], columns.firma_ad))
          setSantiyeName(dinamikData[columns.santiye_ad])
          setSehirName(dinamikData[columns.sehir])
          setProjeKodu(dinamikData[columns.proje_kodu])
          setmodalEditMode(true)
          setmodalAddData(true)
          return false
        })

      }}
      btnDelete={() => {
        setmodalyesnoupdatedel(() => {
          setmodalyesno(true)
          return false
        })
      }}
      btnCancel={() => { setmodalyesnoupdatedel(false) }} ></ModalUpdDel>

    <ModalYesNo
      loading={modalyesno}
      btnNo={() => { setmodalyesno(false) }}
      btnYes={() => {
        setmodalyesno(false)
        santiyeDel(dinamikData)
      }}></ModalYesNo>

  </View>

}

const style_ = StyleSheet.create({
  viewParent: { width: '100%', height: '100%', justifyContent: 'flex-start', alignItems: 'center', padding: 10 },
  viewParentModal: { backgroundColor: colors_.color_white, alignContent: 'center', alignItems: 'center', padding: 10, width: '100%', height: '100%' },
  viewContainer: { width: '100%', height: '100%', justifyContent: 'flex-start', alignItems: 'center' },
  viewContainerModal: { backgroundColor: colors_.color_white, alignContent: 'center', alignItems: 'center', width: '100%', height: '100%' }
})
export default App;
