import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, Modal, Dimensions, ScrollView, Platform, RefreshControl } from 'react-native';
import LActionBar from "../components/LActionBar";
import LActionBarDetails from "../components/LActionBarDetails";

import Prp from "../components/Prp";
import { drawerLabel } from '../staticData/tablesModel';
import { lang_ } from '../staticData/tr';
import { useSelector } from 'react-redux';
import InputBoxSearch from "../components/InputBoxSearch";
import DataNull from "../components/DataNull";

import { imagekullanici, imagesearch } from '../staticData/ImagePath';
import LCard from "../components/LCard";
import LabelNormalTwo from "../components/LabelNormalTwo";
import LabelNormal from "../components/LabelNormal";
import LabelDetailsImg from "../components/LabelDetailsImg";
import DropdownP from "../components/DropdownP";

import BtnOne from "../components/BtnOne";
import ModalYesNo from "../components/ModalYesNo";
import ModalUpdDel from "../components/ModalUpdDel";
import ModalAlert from "../components/ModalAlert";
import InputBoxNormal from "../components/InputBoxNormal";
import { colors_ } from '../staticData/ColorStyle';
import { getKullaniciAll, setDellGlobal, setKullaniciAdd } from '../config/ApiHelper';
import { columns } from '../config/ApiTablesCol';
import { urls } from '../config/ApiUrl';
import { compBorder, compOpacity, lblSize } from '../staticData/SizeStyle';
import { searchStateMulti, strParser, user_token } from '../staticData/StaticVariableMethod';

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

  const [kullaniciName, setKullaniciName] = React.useState("");
  const [kullaniciEmail, setKullaniciEmail] = React.useState("");
  const [kullaniciPass, setKullaniciPass] = React.useState("");
  const [kullaniciRole, setKullaniciRole] = React.useState("");

  const [kullanicilar, setKullanicilar] = useState([])
  const [kullaniciRoller, setKullaniciRoller] = useState([])

  useEffect(() => {

    const subscribeFocus = navigation.addListener('focus', async () => {
      setLoading(true)
      getKullanicilarAll_()
    })

    const subscribeBlur = navigation.addListener('blur', () => {
      setKullanicilar([])
      stateClear()
    })

    return () => {
      subscribeFocus()
      subscribeBlur()
    }

  }, [navigation])

  async function getKullanicilarAll_() {

    const resp = await getKullaniciAll()

    setFilteredDataSource(() => {
      return []
    })

    console.log("resp : ", resp);
    setLoading(false)
    setKullanicilar(resp[0])
    setFilteredDataSource(resp[0])
    setKullaniciRoller(resp[1])
    stateClear()
    setRefreshing(false)
  }

  async function kullaniciAdd(kullaniciName_, kullaniciEmail, kullaniciPass, kullaniciRole, edit) {
    
    
    if (kullaniciName_ === "" || kullaniciEmail === "" || kullaniciRole === "") {
 
      setmodalalertmsg("Formda boş değer olamaz.")
      setmodalalert(true)
      return
    }
    setmodalAddData(false)
    
    setLoading(true)

    const resp = await setKullaniciAdd(usersToken, user_token(usersR), kullaniciName_, kullaniciEmail, kullaniciPass, kullaniciRole, !edit ? urls.kullanici_ekle : urls.kullanici_duzenle + dinamikData[columns.id])

    if (Number(resp[columns.sonuc]) === 1) {
      getKullanicilarAll_()
    } else {
      return { apiStatus: 0 }
    }
  }

  async function kullaniciDell(item) {
    stateClear()
    setLoading(true)
    const resp = await setDellGlobal(usersToken, user_token(usersR), urls.kullanici_sil + item[columns.id])
    if (Number(resp[columns.sonuc]) === 1) {
      getKullanicilarAll_()
    } else {
      return { apiStatus: 0 }
    }
  }

  function stateClear() {
    setKullaniciName("")
    setKullaniciEmail("")
    setKullaniciPass("")
  }

  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      getKullanicilarAll_()
    }, 2000);
  };

  return <View style={{ ...style_.viewContainer }}>

    <LActionBar navigation={navigation} label={drawerLabel.Kullanicilar} addClick={() => {
      setmodalEditMode(false)
      setmodalAddData(true)
    }} />

    <View style={{ ...style_.viewParent }}>


      <InputBoxSearch
        searchParamA={"Kullanıcı Ara"}
        searchValue={search} searchFunc={(text) => {
          const { data_, text_ } = searchStateMulti(text, columns.kullanici_name, columns.kullanici_email, kullanicilar)
          setFilteredDataSource(data_)
          setSearch(text_)
        }}
        sc={false}
        img={imagesearch()} />

      {!loading_ && filteredDataSource.length === 0 && !refreshing && <DataNull />}

      {
        filteredDataSource.length > 0 && <FlatList
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
            />
          }
          data={filteredDataSource}
          style={{ width: '100%', marginBottom: 50 }}
          renderItem={({ item, index }) => {
            return <>
              <LCard key={item.id}>

                <LabelDetailsImg img={imagekullanici()} label1={"Kullanıcı Bilgileri"} onClick={() => {
                  setDinamikData(item)
                  setmodalyesnoupdatedel(true)
                }}></LabelDetailsImg>

                <View style={{ width: Dimensions.get('window').width - 40 }}>
                  <LabelNormalTwo label1={"Ad Soyad"} label2={strParser(item[columns.kullanici_name], 30)} colors__={colors_.color_theme}></LabelNormalTwo>
                  <LabelNormalTwo label1={"E-mail"} label2={strParser(item[columns.kullanici_email], 30)} colors__={colors_.color_theme}></LabelNormalTwo>
                  <LabelNormalTwo label1={"Rolü"} label2={strParser(item[columns.kullanici_rol], 30)} colors__={colors_.color_theme}></LabelNormalTwo>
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

    {loading_ && < Prp loading={loading_} txt={lang_.loading} />}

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
          label={modalEditMode ? "Kullanıcıyı Düzenle" : "Kullanıcı Ekle"} />

        <View style={{ ...style_.viewParentModal }}>

          <ScrollView nestedScrollEnabled={true} scrollIndicatorInsets={{ right: 1 }} style={{ width: '100%', marginBottom: 50 }}>

            <LabelNormal label1={"Kullanıcı Bilgileri"} fw='normal' fontsize={lblSize.labelSizeSmX} op={compOpacity.opac} mb={compBorder.mrgBottomComplete}></LabelNormal>

            <InputBoxNormal label={"Ad Soyad"} inputOct={(val) => { setKullaniciName(val) }} inputvalue={kullaniciName}></InputBoxNormal>

            <InputBoxNormal label={"E-mail"} inputOct={(val) => { setKullaniciEmail(val) }} inputvalue={kullaniciEmail}></InputBoxNormal>

            <InputBoxNormal label={"Şifre"} inputOct={(val) => { setKullaniciPass(val) }} inputvalue={kullaniciPass}></InputBoxNormal>

            <LabelNormal label1={"Kullanıcı Rolü"} fontsize={lblSize.labelSizeSmX} op={compOpacity.opac} mb={compBorder.mrgBottomComplete}></LabelNormal>

            {kullaniciRoller && <DropdownP dataDefauld={kullaniciRole === "" ? "Rol Seçiniz" : kullaniciRole} mb={compBorder.mrgBottomComplete} data={kullaniciRoller} onChange={(index, val) => { setKullaniciRole(val) }} />}

            <View style={{ width: '100%', justifyContent: 'center', alignItems: 'center', marginBottom: 50, top: 10 }}>
              <View style={{ width: '95%', justifyContent: 'center', alignItems: 'center' }}>
                <BtnOne h={40} label={modalEditMode ? "Kullanıcıyı Düzenle" : "Kullanıcıyı Ekle"} onClick={() => {
                  kullaniciAdd(kullaniciName, kullaniciEmail, kullaniciPass, kullaniciRole, modalEditMode)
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
          setKullaniciName(dinamikData[columns.kullanici_name])
          setKullaniciEmail(dinamikData[columns.kullanici_email])
          setKullaniciRole(dinamikData[columns.kullanici_rol])
          setKullaniciPass("")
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
        kullaniciDell(dinamikData)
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
