import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, Modal, Dimensions, Platform, RefreshControl, SafeAreaView } from 'react-native';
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

import BtnOne from "../components/BtnOne";
import ModalYesNo from "../components/ModalYesNo";
import ModalUpdDel from "../components/ModalUpdDel";
import ModalAlert from "../components/ModalAlert";
import InputBoxNormal from "../components/InputBoxNormal";
import { colors_ } from '../staticData/ColorStyle';
import { compBorder } from '../staticData/SizeStyle';
import { getDepartmanlarAll, setDellGlobal, setDepartmanAdd } from '../config/ApiHelper';
import { columns } from '../config/ApiTablesCol';
import { urls } from '../config/ApiUrl';
import { rol_I_, searchState, user_rol, user_token } from '../staticData/StaticVariableMethod'
import { style_ } from '../staticData/Style';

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

  const [departmanName, setDepartmanName] = React.useState("");
  const [departmanlar, setDepartmanlar] = useState([])

  useEffect(() => {
    const subscribeFocus = navigation.addListener('focus', async () => {
      setLoading(true)
      getDepartmanlarAll_()
    })
    const subscribeBlur = navigation.addListener('blur', () => {
      setDepartmanlar([])
      stateClear()
    })
    return () => {
      subscribeFocus()
      subscribeBlur()
    }
  }, [navigation])

  async function getDepartmanlarAll_() {
    const resp = await getDepartmanlarAll()
    setFilteredDataSource(() => {
      return []
    })
    setLoading(false)
    setDepartmanlar(resp)
    setFilteredDataSource(resp)
    stateClear()
    setRefreshing(false)
  }

  async function departmanAdd(departmanName, edit) {
    if (departmanName === "") {
      setmodalalertmsg("Departman Adı boş olamaz.")
      setmodalalert(true)
      return
    }

    setmodalAddData(false)

    setLoading(true)

    const resp = await setDepartmanAdd(usersToken, user_token(usersR), departmanName, !edit ? urls.departman_ekle : urls.departman_duzenle + dinamikData[columns.id])

    if (Number(resp[columns.sonuc]) === 1) {
      stateClear()
      getDepartmanlarAll_()
    } else {
      return { apiStatus: 0 }
    }
  }

  async function departmanDel(item) {
    stateClear()
    setLoading(true)
    const resp = await setDellGlobal(usersToken, user_token(usersR), urls.departman_sil + item[columns.id])
    if (Number(resp[columns.sonuc]) === 1) {
      getDepartmanlarAll_()
    } else {
      return { apiStatus: 0 }
    }
  }

  function stateClear() {
    setDepartmanName("")
    setSearch("")
  }

  const [refreshing, setRefreshing] = useState(false); // Yenileme durumu

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      getDepartmanlarAll_()
    }, 1000)
  };

  return <SafeAreaView style={style_.viewContainer}>

    <LActionBar add={user_rol(usersR) === rol_I_ ? false : true} navigation={navigation} label={drawerLabel.MasrafDep} addClick={() => {
      setmodalEditMode(false)
      setmodalAddData(true)
    }} />

    <View style={style_.containerBody}>

      <View style={style_.containerTop}>

        <InputBoxSearch
          searchParamA={"Masraf Departmanı Ara"}
          searchValue={search} searchFunc={(text) => {
            const { data_, text_ } = searchState(text, columns.departman_adi, departmanlar)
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
            renderItem={({ item, index }) => {
              return <>
                <LCard key={item.id}>

                  <LabelDetails imageStatus={user_rol(usersR) === rol_I_ ? false : true} mb={compBorder.mrgBottomComplete} label1={"#" + (item.id + 1)} onClick={() => {
                    setDinamikData(item)
                    setmodalyesnoupdatedel(true)
                  }}></LabelDetails>

                  <View style={{ width: '100%' }}>
                    <LabelNormalTwo lWd='35%' label1={"Departman Adı"} label2={item[columns.departman_adi]} colors__={colors_.color_theme}></LabelNormalTwo>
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
          label={modalEditMode ? "Departmanı Düzenle" : "Departman Ekle"} />

        <View style={style_.viewParentModal}>

          <InputBoxNormal label={"Departman Adı"} inputOct={(val) => { setDepartmanName(val) }} inputvalue={departmanName}></InputBoxNormal>

          <View style={{ width: '100%', justifyContent: 'center', alignItems: 'center', marginBottom: 50, top: 10 }}>
            <View style={{ width: '95%', justifyContent: 'center', alignItems: 'center' }}>
              <BtnOne h={40} label={modalEditMode ? "Masraf Departmanı Düzenle" : "Masraf Departmanı Ekle"} onClick={() => {
                departmanAdd(departmanName, modalEditMode)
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
          setDepartmanName(dinamikData[columns.departman_adi])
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
        departmanDel(dinamikData)
      }}></ModalYesNo>

  </SafeAreaView>
}
export default App;
