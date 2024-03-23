import React, { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { View, StyleSheet, FlatList, Modal, Dimensions, Platform, RefreshControl, SafeAreaView, Text } from 'react-native';
import LActionBar from "../components/LActionBar";
import LActionBarDetails from "../components/LActionBarDetails";

import Prp from "../components/Prp";
import { drawerLabel } from '../staticData/tablesModel';
import { lang_ } from '../staticData/tr';
import { useSelector } from 'react-redux';
import InputBoxSearch from "../components/InputBoxSearch";
import { imagesearch } from '../staticData/ImagePath';
import LCard from "../components/LCard";
import LabelNormalTwo from "../components/LabelNormalTwo";
import LabelDetails from "../components/LabelDetails";
import DataNull from "../components/DataNull";
import { style_ } from '../staticData/Style';

import BtnOne from "../components/BtnOne";
import ModalYesNo from "../components/ModalYesNo";
import ModalUpdDel from "../components/ModalUpdDel";
import ModalAlert from "../components/ModalAlert";
import InputBoxNormal from "../components/InputBoxNormal";
import { colors_ } from '../staticData/ColorStyle';
import { compBorder } from '../staticData/SizeStyle';
import { getFirmalarAll, setDellGlobal, setFirmaAdd } from '../config/ApiHelper';
import { columns } from '../config/ApiTablesCol';
import { urls } from '../config/ApiUrl';
import { btnActionAdd, rol_I_, searchStateMulti, strParser, user_rol, user_token } from '../staticData/StaticVariableMethod';


const App = ({ navigation }) => {

  const { usersR } = useSelector(state => state.usersR);
  const { usersToken } = useSelector(state => state.usersToken);

  const [loading_, setLoading] = useState(false)

  const [modalyesno, setmodalyesno] = useState(false)
  const [modalyesnoupdatedel, setmodalyesnoupdatedel] = useState(false)
  const [modalalert, setmodalalert] = useState(false)
  const [modalAddData, setmodalAddData] = useState(false)
  const [modalEditMode, setmodalEditMode] = useState(false)
  const [modalalertmsg, setmodalalertmsg] = useState("")
  const [dinamikData, setDinamikData] = useState([])

  const [search, setSearch] = useState('');
  const [filteredDataSource, setFilteredDataSource] = useState([]);

  const [firmaName, setfirmaName] = React.useState("");
  const [firmaVkn, setfirmaVkn] = React.useState("");
  const [firmalar, setFirmalar] = useState([])

  useLayoutEffect(() => {
    console.log("useLayoutEffect");
  })

  useEffect(() => {
    console.log("useEffect");

    const subscribeFocus = navigation.addListener('focus', async () => {

      setLoading(true)
      getFirmalarAll_()
    })
    const subscribeBlur = navigation.addListener('blur', () => {
      setFirmalar([])
      stateClear()
    })
    return () => {
      subscribeFocus()
      subscribeBlur()
    }
  }, [navigation])

  async function getFirmalarAll_() {
    const resp = await getFirmalarAll()
    setFilteredDataSource(() => { return [] })
    setLoading(false)
    setFirmalar(resp)
    setFilteredDataSource(resp)
    stateClear()
    setRefreshing(false)
  }

  async function firmalarAdd(firmaName_, firmaVkn_, edit) {

    if (firmaName_ === "" || firmaVkn_ === "") {
      setmodalalertmsg("Formda boş değer olamaz.")
      setmodalalert(true)
      return
    }

    setmodalAddData(false)

    setLoading(true)

    const resp = await setFirmaAdd(usersToken, user_token(usersR), firmaName_, firmaVkn_, !edit ? urls.firma_ekle : urls.firma_duzenle + dinamikData[columns.id])

    if (Number(resp[columns.sonuc]) === 1) {
      stateClear()
      getFirmalarAll_()
    } else {
      return { apiStatus: 0 }
    }
  }

  async function firmaDel(item) {
    stateClear()
    setLoading(true)
    const resp = await setDellGlobal(usersToken, user_token(usersR), urls.firma_sil + item[columns.id])
    if (Number(resp[columns.sonuc]) === 1) {
      getFirmalarAll_()
    } else {
      return { apiStatus: 0 }
    }
  }

  function stateClear() {
    setfirmaName("")
    setfirmaVkn("")
    setSearch("")
  }

  const [refreshing, setRefreshing] = useState(false)

  // Yenileme fonksiyonu
  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      getFirmalarAll_()
    }, 1000)
  }

  const addClick = useCallback(() => {
    setmodalEditMode(false)
    setmodalAddData(true)
  }, [])

  const searchFunc = useCallback((text) => {
    const { data_} = searchStateMulti(text, columns.firma_ad, columns.firma_vkn, firmalar)
    setFilteredDataSource(data_)
    setSearch(text)
  }, [search])

  return <SafeAreaView style={style_.viewParent}>

    <LActionBar add={btnActionAdd(usersR)} navigation={navigation} label={drawerLabel.Firmalar} addClick={addClick} />

    <View style={style_.containerBody}>

      <View style={style_.containerTop}>

        <InputBoxSearch searchParamA={"Firma Ara"} searchValue={search} searchFunc={searchFunc} />

      </View>

      <View style={style_.containerFlat}>

        {!loading_ && filteredDataSource.length === 0 && !refreshing && <DataNull />}

        {
          filteredDataSource && <FlatList
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
              />
            }
            data={filteredDataSource}
            style={{ flex: 1, width: '100%' }}
            renderItem={({ item, index }) => {
              return <>
                <LCard key={item.id}>

                  <LabelDetails imageStatus={user_rol(usersR) === rol_I_ ? false : true} mb={compBorder.mrgBottomComplete} label1={"#" + (item.id + 1)} onClick={() => {
                    setDinamikData(item)
                    setmodalyesnoupdatedel(true)
                  }}></LabelDetails>

                  <View style={{ width: Dimensions.get('window').width - 40 }}>

                    <LabelNormalTwo lWd='25%' label1={"Firma Adı"} label2={item[columns.firma_ad]} colors__={colors_.color_theme}></LabelNormalTwo>

                    <LabelNormalTwo lWd='25%' label1={"Firma vkn"} label2={item[columns.firma_vkn]} colors__={colors_.color_theme}></LabelNormalTwo>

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

    </View>

    {loading_ && < Prp txt={lang_.loading} />}

    <Modal
      transparent={true}
      animationType="slide"
      visible={modalAddData}
      onRequestClose={() => { }}>
      <SafeAreaView style={style_.viewContainer}>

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
          label={modalEditMode ? "Firmayı Düzenle" : "Firma Ekle"} />

        <View style={style_.viewParentModal}>

          <InputBoxNormal label={"Firma Adı"} inputOct={(val) => { setfirmaName(val) }} inputvalue={firmaName}></InputBoxNormal>

          <InputBoxNormal label={"Firma Vkn"} inputOct={(val) => { setfirmaVkn(val) }} inputvalue={firmaVkn}></InputBoxNormal>

          <View style={{ width: '100%', justifyContent: 'center', alignItems: 'center', marginBottom: 50, top: 10 }}>
            <View style={{ width: '95%', justifyContent: 'center', alignItems: 'center' }}>
              <BtnOne h={40} label={modalEditMode ? "Firma Düzenle" : "Firma Ekle"} onClick={() => {
                firmalarAdd(firmaName, firmaVkn, modalEditMode)
              }}></BtnOne>
            </View>
          </View>

        </View>

      </SafeAreaView>

      <ModalAlert loading={modalalert} label1={modalalertmsg} btnOk={() => { setmodalalert(false) }}></ModalAlert>

    </Modal>

    <ModalUpdDel
      loading={modalyesnoupdatedel}
      btnUpdate={() => {
        setmodalyesnoupdatedel(() => {
          setfirmaName(dinamikData[columns.firma_ad])
          setfirmaVkn(dinamikData[columns.firma_vkn])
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
        firmaDel(dinamikData)
      }}></ModalYesNo>

  </SafeAreaView>
}

export default App;
