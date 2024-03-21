import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, Modal, Platform, Dimensions, RefreshControl, SafeAreaView } from 'react-native';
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
import LabelNormal from "../components/LabelNormal";
import LabelDetails from "../components/LabelDetails";
import DataNull from "../components/DataNull";

import BtnOne from "../components/BtnOne";
import ModalYesNo from "../components/ModalYesNo";
import ModalUpdDel from "../components/ModalUpdDel";
import ModalAlert from "../components/ModalAlert";
import DropdownP from "../components/DropdownP";
import InputBoxNormal from "../components/InputBoxNormal";
import { colors_ } from '../staticData/ColorStyle';
import { compBorder, compOpacity, lblSize } from '../staticData/SizeStyle';
import { getFieldId, getDepartmanList, getFieldName, getMasrafAll, setDellGlobal, setMasrafAdd, getObjectToArray } from '../config/ApiHelper';
import { columns } from '../config/ApiTablesCol';
import { urls } from '../config/ApiUrl';
import { rol_I_, searchStateMulti, strParser, user_rol, user_token } from '../staticData/StaticVariableMethod';
import { style_ } from '../staticData/Style';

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
  const [dinamikData, setDinamikData] = useState([])

  const [search, setSearch] = useState('');
  const [filteredDataSource, setFilteredDataSource] = useState([]);

  const [drop, setDrop] = React.useState("");
  const [masrafName, setMasrafName] = React.useState("");

  const [masrafMerkezleri, setmasrafMerkezleri] = useState([])
  const [departmanlar, setdepartmanlar] = useState([])

  useEffect(() => {
    const subscribeFocus = navigation.addListener('focus', async () => {
      setLoading(true)
      getMasraflarAll_()
    })
    const subscribeBlur = navigation.addListener('blur', () => {
      setmasrafMerkezleri([])
      setdepartmanlar([])
      stateClear()
    })
    return () => {
      subscribeFocus()
      subscribeBlur()
    }
  }, [navigation])

  async function getMasraflarAll_() {
    const resp = await getMasrafAll()
    setFilteredDataSource(() => {
      return []
    })
    setLoading(false)
    setmasrafMerkezleri(resp[0])
    setFilteredDataSource(resp[0])
    setdepartmanlar(resp[1])
    stateClear()
    setRefreshing(false)
  }

  async function masrafAdd(masrafName, drop, edit) {
    if (masrafName === "" || drop === "") {
      setmodalalertmsg("Formda boş değer olamaz.")
      setmodalalert(true)
      return
    }

    setmodalAddData(false)

    setLoading(true)

    const resp = await setMasrafAdd(usersToken, user_token(usersR), masrafName, getFieldId(departmanlar, drop, columns.departman_adi), !edit ? urls.masraf_merkezi_ekle : urls.masraf_merkezi_duzenle + dinamikData[columns.id])

    if (Number(resp[columns.sonuc]) === 1) {
      stateClear()
      getMasraflarAll_()
    } else {
      return { apiStatus: 0 }
    }
  }

  async function masrafDel(item) {
    stateClear()
    setLoading(true)
    const resp = await setDellGlobal(usersToken, user_token(usersR), urls.masraf_merkezi_sil + item[columns.id])
    if (Number(resp[columns.sonuc]) === 1) {
      getMasraflarAll_()
    } else {
      return { apiStatus: 0 }
    }
  }

  function stateClear() {
    setMasrafName("")
    setSearch("")
  }

  const [refreshing, setRefreshing] = useState(false); // Yenileme 

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      getMasraflarAll_()
    }, 1000);
  };

  return <SafeAreaView style={style_.viewContainer}>

    <LActionBar add={user_rol(usersR) === rol_I_ ? false : true} navigation={navigation} label={drawerLabel.MasrafDep} addClick={() => {
      setmodalEditMode(false)
      setmodalAddData(true)
    }} />

    <View style={style_.containerBody}>

      <View style={style_.containerTop}>
  
        <InputBoxSearch
          searchParamA={"Masraf Merkezi Ara"}
          searchValue={search} searchFunc={(text) => {
            const { data_, text_ } = searchStateMulti(text, columns.masraf_adi, columns.departman_adi, masrafMerkezleri)
            setFilteredDataSource(data_)
            setSearch(text_)
          }}
          sc={false}
          img={imagesearch()} />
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
            renderItem={({ item }) => {
              return <>
                <LCard key={item.id}>

                  <LabelDetails imageStatus={user_rol(usersR) === rol_I_ ? false : true} mb={compBorder.mrgBottomComplete} label1={"#" + (item.id)} onClick={() => {
                    setDinamikData(item)
                    setmodalyesnoupdatedel(true)
                  }}></LabelDetails>

                  <View style={{ width: '100%' }}>
                    <LabelNormalTwo lWd='35%' label1={"Masraf Adı"} label2={item[columns.masraf_adi]} colors__={colors_.color_theme}></LabelNormalTwo>
                    <LabelNormalTwo lWd='35%' label1={"Departman Adı"} label2={getFieldName(departmanlar, item[columns.departman_id], columns.departman_adi)} colors__={colors_.color_theme}></LabelNormalTwo>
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

          label={modalEditMode ? "Masrafı Düzenle" : "Masraf Ekle"} />

        <View style={style_.viewParentModal}>

          <InputBoxNormal label={"Masraf Adı"} inputOct={(val) => { setMasrafName(val) }} inputvalue={masrafName}></InputBoxNormal>

          <LabelNormal label1={"Departman"} fontsize={lblSize.labelSizeSmX} op={compOpacity.opac} mb={compBorder.mrgBottomComplete}></LabelNormal>

          {departmanlar && <DropdownP
            mb={compBorder.mrgBottomComplete}
            dataDefauld={modalEditMode ? getFieldName(departmanlar, dinamikData[columns.departman_id], columns.departman_adi) : "Departman Seçiniz"}
            data={getObjectToArray(departmanlar, columns.departman_adi)}
            onChange={(index, val) => { setDrop(val) }} />}

          <View style={{ width: '100%', justifyContent: 'center', alignItems: 'center', marginBottom: 50, top: 10 }}>
            <View style={{ width: '95%', justifyContent: 'center', alignItems: 'center' }}>
              <BtnOne h={40} label={modalEditMode ? "Masrafı Düzenle" : "Masraf Ekle"} onClick={() => {
                masrafAdd(masrafName, drop, modalEditMode)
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
          setDrop(getFieldName(departmanlar, dinamikData[columns.departman_id], columns.departman_adi))
          setMasrafName(dinamikData[columns.masraf_adi])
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
        masrafDel(dinamikData)
      }}></ModalYesNo>


  </SafeAreaView>
}

export default App;
