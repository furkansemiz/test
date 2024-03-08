import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, Modal, Platform, Dimensions, RefreshControl } from 'react-native';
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
import { colors_ } from '../staticData/ColorStyle';
import { compBorder, compOpacity, lblSize } from '../staticData/SizeStyle';
import { getFieldId, getFieldName, setDellGlobal, getObjectToArray, setProjeAdd, getUserAndProject } from '../config/ApiHelper';
import { columns } from '../config/ApiTablesCol';
import { urls } from '../config/ApiUrl';
import { searchState, searchStateMulti, user_token } from '../staticData/StaticVariableMethod';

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

  const [kullanici, setKullanici] = React.useState("");
  const [proje, setProje] = React.useState("");

  const [kullanicilar, setKullanicilar] = useState([])
  const [projeler, setProjeler] = useState([])

  const [projeTarget, setProjeTarget] = useState([])

  useEffect(() => {
    const subscribeFocus = navigation.addListener('focus', async () => {
      setLoading(true)
      getUserAndProjectAll_()
    })
    const subscribeBlur = navigation.addListener('blur', () => {
      setProjeler([])
      setKullanicilar([])
    })
    return () => {
      subscribeFocus()
      subscribeBlur()
    }
  }, [navigation])

  async function getUserAndProjectAll_() {
    const resp = await getUserAndProject()
    
    setLoading(false)
    setProjeler(resp[0])
    setKullanicilar(resp[1])

    const data = []
    resp[2].length > 0 && resp[2].map((item) => {
      data.push(
        {
          id: item[columns.id],
          name: getFieldName(resp[1], item[columns.user_id_post], columns.kullanici_name),
          ad: getFieldName(resp[0], item[columns.proje_id], columns.santiye_ad)
        }
      )
    })

    setProjeTarget(data)
    setFilteredDataSource(data)
    setRefreshing(false)
  }

  async function projeAdd(edit,kullanici,proje) {

    if (kullanici === "" || proje === "") {
      setmodalalertmsg("Formda Boş değer olamaz.")
      setmodalalert(true)
      return
    }
    
    setmodalAddData(false)

    setLoading(true)

    const resp = await setProjeAdd(usersToken, user_token(usersR), getFieldId(kullanicilar, kullanici, columns.kullanici_name), getFieldId(projeler, proje, columns.santiye_ad), !edit ? urls.kullanici_proje_ekle : urls.kullanici_proje_duzenle + dinamikData[columns.id])

    if (Number(resp[columns.sonuc]) === 1) {
      getUserAndProjectAll_()
    } else {
      return { apiStatus: 0 }
    }
  }

  async function projeDel(item) {
    setLoading(true)
    const resp = await setDellGlobal(usersToken, user_token(usersR), urls.kullanici_proje_sil + item[columns.id])
    if (Number(resp[columns.sonuc]) === 1) {
      getUserAndProjectAll_()
    } else {
      return { apiStatus: 0 }
    }
  }

  const [refreshing, setRefreshing] = useState(false); 

  const onRefresh = () => {

    setFilteredDataSource(() => {
      return []
    })
    setRefreshing(true); 
    setTimeout(() => {
      getUserAndProjectAll_()
    }, 2000);
  };
  
  return <View style={{ ...style_.viewContainer }}>

    <LActionBar navigation={navigation} label={drawerLabel.KullaniciProjeEkle} addClick={() => {
      setKullanici("")
      setProje("")
      setmodalEditMode(false)
      setmodalAddData(true)
    }} />

    <View style={{ ...style_.viewParent }}>


      <InputBoxSearch
        searchParamA={"Proje Ara"}
        searchValue={search} searchFunc={(text) => {
          const { data_, text_ } = searchStateMulti(text, columns.kullanici_name,columns.santiye_ad, projeTarget)
          setFilteredDataSource(data_)
          setSearch(text_)
        }}
        sc={false}
        img={imagesearch()} />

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
          style={{ width: '100%', marginBottom: 40 }}
          renderItem={({ item }) => {
            return <>
              <LCard key={item.id}>

                <LabelDetails mb={compBorder.mrgBottomComplete} label1={"#" + (item.id)} onClick={() => {
                  setDinamikData(item)
                  setmodalyesnoupdatedel(true)
                }}></LabelDetails>

                <View style={{ width: '100%' }}>
                  <LabelNormalTwo label1={"Kullanıcı Adı"} label2={item[columns.kullanici_name]} colors__={colors_.color_theme}></LabelNormalTwo>
                  <LabelNormalTwo label1={"Proje Adı"} label2={item[columns.santiye_ad]} colors__={colors_.color_theme}></LabelNormalTwo>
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
            setmodalAddData(false)
          }}
          delClick={() => {
            setmodalAddData(() => {
              setmodalyesno(true)
              return false
            })
          }}
          label={modalEditMode ? "Proje Düzenle" : "Proje Ekle"} />

        <View style={{ ...style_.viewParentModal }}>

          <LabelNormal label1={"Kullanıcı Seçiniz"} fontsize={lblSize.labelSizeSmX} op={compOpacity.opac} mb={compBorder.mrgBottomComplete}></LabelNormal>

          {kullanicilar && <DropdownP
            mb={compBorder.mrgBottomComplete}
            dataDefauld={modalEditMode ? dinamikData[columns.kullanici_name] : "Kullanıcı Seçiniz"}
            data={getObjectToArray(kullanicilar, columns.kullanici_name)}
            onChange={(index, val) => { setKullanici(val) }} />}

          <LabelNormal label1={"Proje Seçiniz"} fontsize={lblSize.labelSizeSmX} op={compOpacity.opac} mb={compBorder.mrgBottomComplete}></LabelNormal>

          {projeler && <DropdownP
            mb={compBorder.mrgBottomComplete}
            dataDefauld={modalEditMode ? dinamikData[columns.santiye_ad] : "Proje Seçiniz"}
            data={getObjectToArray(projeler, columns.santiye_ad)}
            onChange={(index, val) => { setProje(val) }} />}

          <View style={{ width: '100%', justifyContent: 'center', alignItems: 'center', marginBottom: 50, top: 10 }}>
            <View style={{ width: '95%', justifyContent: 'center', alignItems: 'center' }}>
              <BtnOne h={40} label={modalEditMode ? "Proje Düzenle" : "Proje Ekle"} onClick={() => {
                projeAdd(modalEditMode,kullanici,proje)
              }}></BtnOne>
            </View>
          </View>

        </View>

      </View>

      <ModalAlert loading={modalalert} label1={modalalertmsg} btnOk={() => { setmodalalert(false) }}></ModalAlert>

    </Modal>

    <ModalUpdDel
      loading={modalyesnoupdatedel}
      btnUpdate={() => {
        setmodalyesnoupdatedel(() => {

          setProje(dinamikData[columns.santiye_ad])
          setKullanici(dinamikData[columns.kullanici_name])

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
        projeDel(dinamikData)
      }}></ModalYesNo>


  </View>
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
