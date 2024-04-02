import React, { useCallback, useEffect, useState } from 'react';
import LActionBar from "../components/LActionBar";
import LActionBarDetails from "../components/LActionBarDetails";
import ImageViewer from 'react-native-image-zoom-viewer';
import Prp from "../components/Prp";
import OdemelerTop from "../components/OdemelerTop";
import InputBoxSearch from "../components/InputBoxSearch";
import LCard from "../components/LCard";
import LabelNormalTwo from "../components/LabelNormalTwo";
import LabelNormal from "../components/LabelNormal";
import LabelDetails from "../components/LabelDetails";
import BtnTwo from "../components/BtnTwo";
import BtnTwoLeft from "../components/BtnTwoLeft";
import BtnOne from "../components/BtnOne";
import LabelOptionsBtn from "../components/LabelOptionsBtn";
import ModalYesNo from "../components/ModalYesNo";
import ModalUpdDel from "../components/ModalUpdDel";
import ModalAlert from "../components/ModalAlert";
import DataNull from "../components/DataNull";
import InputBoxNormal from "../components/InputBoxNormal";
import DateTimePickerModal from "react-native-modal-datetime-picker";

import { colors_ } from '../staticData/ColorStyle';
import { line } from '../components/Line';
import { compOpacity, lblSize } from '../staticData/SizeStyle';
import { columns } from '../config/ApiTablesCol';
import { TextInputMask } from 'react-native-masked-text'
import { getFieldName, getIslemler, getOdeme, setCekRevize_, setDellGlobalGet, setOdemeOnay, setTutarRevize_ } from '../config/ApiHelper';
import { linkPrefix, urls } from '../config/ApiUrl';
import { useDispatch, useSelector } from 'react-redux';
import { roles, rolesTag, strParser, userBtnAdd, user_id, user_rol, user_token } from '../staticData/StaticVariableMethod';
import { ActionsReducer_ } from '../store/actionState/ActionsReducer';
import { style_ } from '../staticData/Style';
import { View, Text, FlatList, Modal, ScrollView, Linking, Dimensions, RefreshControl, TouchableOpacity, ActivityIndicator, SafeAreaView, Button } from 'react-native';
import { drawerLabel } from '../staticData/tablesModel';
import { lang_ } from '../staticData/tr';
import messaging from '@react-native-firebase/messaging';
import moment from 'moment';
import { IconButton } from 'react-native-paper';
import { imageback, imagecalendar } from '../staticData/ImagePath';

const App = ({ navigation }) => {

  const { usersR } = useSelector(state => state.usersR);
  const { usersToken } = useSelector(state => state.usersToken);

  const [odemeDetay, setodemeDetay] = useState([])
  const [odemeDetayFiles, setodemeDetayFiles] = useState([])
  const [odemeOnay, setodemeOnay] = useState([])
  const [loading_, setLoading] = useState(false)
  const [loading_Lira, setLoadingLira] = useState(false)
  const [toplabelStat, settoplabelStat] = useState([{ data: true }, { data: false }, { data: false }, { data: false }, { data: false }])
  const [details, setdetails] = useState(false)
  const [detailsApply, setdetailsApply] = useState(false)
  const [modalyesno, setmodalyesno] = useState(false)
  const [modalIslemOnay, setmodalIslemOnay] = useState(false)
  const [modalIslemOnayRed, setmodalIslemOnayRed] = useState(false)
  const [modalyesnoupdatedel, setmodalyesnoupdatedel] = useState(false)
  const [modalZoomView, setmodalZoom] = useState(false)
  const [modalOdemeNotification, setModalOdemeNotification] = useState(false)
  const [dinamiklink, setdinamiklink] = useState("")
  const [modalalert, setmodalalert] = useState(false)
  const [modalalertlira, setmodalalertlira] = useState(false)
  const [modalalertmsg, setmodalalertmsg] = useState("")
  const [modalalertmsglira, setmodalalertmsglira] = useState("")
  const [dinamikData, setDinamikData] = useState([])
  const [dinamikDataOdeme, setDinamikDataOdeme] = useState([])
  const [dinamikDataNotification, setDinamikDataNotification] = useState([])
  const [dinamikDataid, setDinamikDataid] = useState(0)
  const [search, setSearch] = React.useState("");
  const [redSebebi, setredSebebi] = React.useState("");
  const [redSebebilabel, setredSebebilabel] = React.useState("");
  const [filteredDataSource, setFilteredDataSource] = useState([]);
  const [odemelerList, setOdemelerList] = useState([]);
  const [departmanlar, setdepartmanlar] = useState([]);
  const [masraflar, setmasraflar] = useState([]);
  const [kullanicilar, setkullanicilar] = useState([]);

  const [cekRevizeNew, setCekRevizeNew] = useState("");
  const [cekVadeRevizeNew, setCekVadeRevizeNew] = useState("");
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const [cekRevize, setCekRevize] = useState(false);
  const [cekRevizeDinamikId, setCekRevizeDinamikId] = useState(0);

  const [tutarRevize, setTutarRevize] = useState(false);
  const [tutarRevizeDinamik, setTutarRevizeDinamik] = useState("");
  const [tutarRevizeDinamikId, setTutarRevizeDinamikId] = useState(0);
  const [tutarRevizeDinamikEski, setTutarRevizeDinamikEski] = useState(null);

  const [pageLink, setPageLink] = useState("")
  const [islemdetay, setislemdetay] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const dispatch = useDispatch()

  const dateFormat = "YYYY-MM-DD"

  const odemeType = {
    odemeBekleyen: "/bekleyen",
    odemeOk: "/onayladiklarim",
    odemeRed: "/reddedilenler",
    odemeTamam: "/tamamlananlar",
    onayBekleyen: "/onay-bekleyen",
    all: "/all"
  }

  useEffect(() => {

    navigation.addListener('focus', async () => {
      setLoading(true)
      getOperation(user_rol(usersR) === roles.rol_Admin_ ? odemeType.all : odemeType.odemeBekleyen)
    })

    navigation.addListener('blur', () => { })

    notificationConfigure()

  }, [navigation])

  const notificationConfigure = useCallback(() => {

    messaging().onMessage(remoteMessage => notifyView(remoteMessage.data))

    messaging().onNotificationOpenedApp(remoteMessage => notifyView(remoteMessage.data))

    messaging().getInitialNotification().then(remoteMessage => remoteMessage && notifyView(remoteMessage.data))

  }, [])

  async function notifyView(data) {
    const resp = await getOdeme(urls.odeme_get_id + data[columns.odemeId])
    setmodalIslemOnay(false)
    setmodalIslemOnayRed(false)
    setmodalZoom(false)
    setmodalalert(false)
    setmodalalertlira(false)
    setmodalyesno(false)
    setmodalyesnoupdatedel(false)
    setDinamikDataNotification(data)
    setDinamikDataOdeme([resp[columns.record]])
  }

  useEffect(() => { dinamikDataOdeme.length > 0 && setModalOdemeNotification(() => { return true }) }, [dinamikDataOdeme])

  function getLink(params) {
    return linkPrefix + "odemeler/" + user_id(usersR) + params
  }

  async function getOperation(linkNext) {
    try {

      setPageLink(linkNext)

      const resp = await getIslemler(getLink(linkNext))

      setFilteredDataSource(() => { return [] })

      setOdemelerList(() => { return resp[0][columns.record] })
      setFilteredDataSource(() => { return resp[0][columns.record] })
      setmasraflar(() => { return resp[1] })
      setdepartmanlar(() => { return resp[2] })
      setkullanicilar(() => { return resp[3] })

      // console.log("resp[0] : ", resp[0]);

      // console.log("resp o : ", resp[0]);
      setLoading(() => { return false })

      if (islemdetay.length > 0) {
        setislemdetay(() => { return [] })
        // setmodalalertmsg(() => { return "İşlem onaylandı" })
        // setmodalalert(true)
      }

      setRefreshing(false);

      // const getT = await setToken()
      // getT === 0 ? BackHandler.exitApp() : console.log("get T sistem açık...")

    } catch (error) {
      setLoading(false)
    }

  }

  function topClick(params) {
    settoplabelStat((prevstate) => prevstate.filter((item, index) => {
      if (index === params) {
        item.data = true
      } else {
        item.data = false
      }
      return item
    }))

    setLoading(true)

    switch (params) {
      case 0:
        getOperation(odemeType.odemeBekleyen)
        break;
      case 1:
        getOperation(odemeType.odemeOk)
        break;
      case 2:
        getOperation(odemeType.odemeRed)
        break;
      case 3:
        getOperation(odemeType.odemeTamam)
        break;
      case 4:
        getOperation(odemeType.onayBekleyen)
        break;
    }
  }

  function firmalarigetir(item) {
    let aliciUnvanlar = ""

    item[columns.odeme_part].map((item) => {
      if (aliciUnvanlar === "") {
        aliciUnvanlar = item[columns.odeme_part_alici_unvan] + ","
      } else {
        aliciUnvanlar = aliciUnvanlar + item[columns.odeme_part_alici_unvan]
      }
    })
    return aliciUnvanlar.substring(0, aliciUnvanlar.length - 1)
  }

  function toplamlarigetir(item) {
    let toplam = 0

    item[columns.odeme_part].map((item) => {
      toplam = toplam + Number(item[columns.odeme_part_tutar])
    })
    return toplam
  }

  function searchState(text, targetColName, getState) {
    let data_
    if (text) {
      const newData = getState.filter(function (item) {

        let itemDataColA = item[columns.proje][targetColName] ? item[columns.proje][targetColName].toUpperCase() : ''.toUpperCase();
        let textDataColA = text.toUpperCase();

        if (itemDataColA.indexOf(textDataColA) > -1) {
          return itemDataColA.indexOf(textDataColA) > -1;
        }

      });
      data_ = newData
    } else {
      data_ = getState
    }
    return { data_ }
  }

  async function islemOnay() {

    setdetailsApply(false)
    setdetails(false)

    setTimeout(async () => {

      setLoading(true)

      try {
        const resp = await setOdemeOnay(
          usersToken,
          user_token(usersR),
          user_id(usersR),
          islemdetay[0]['p1'],
          islemdetay[0]['p2'],
          Number(islemdetay[0]['p3']) === 0 ? redSebebi : "",
          (Number(islemdetay[0]['p3']) === 0 ? urls.odeme_red : urls.odeme_onay) + "/" + odemeOnay[columns.id])

        setLoading(false)

        setTimeout(() => {
          setmodalalertmsg(resp.msg)
          setmodalalert(true)
        }, 300);

      } catch (error) {
        setLoading(false)
      }

    }, 200);

  }

  const opacityMethod = (rol_, rol_user) => (rol_.includes(rol_user) || rol_user.includes(roles.rol_Admin_)) ? true : false

  function getOnay(headerStr, rol_, rol_user, onayStatus, user, date, rolStatus) {

    if (onayStatus === 0) {
      return <>
        <LabelOptionsBtn disabled_={rol_user.includes(roles.rol_I_) ? true : false}
          opacity_={opacityMethod(rol_, rol_user) ? 1 : 0.4}
          label1={headerStr}
          onClickNo={() => {
            if (rol_.includes(rol_user) || rol_user.includes(roles.rol_Admin_)) {
              setislemdetay([{
                p1: rol_,
                p2: rolStatus,
                p3: 0,
                p4: "İşlem Uyarısı",
                p5: "İşlemi Reddetmek istediğinizden eminmisiniz ?",
              }])
              setredSebebi("")
              setmodalIslemOnayRed(true)
              return
            }
            alert("yetkisiz giriş")
          }}
          onClickYes={() => {
            if (rol_.includes(rol_user) || rol_user.includes(roles.rol_Admin_)) {
              setislemdetay([{
                p1: rol_,
                p2: rolStatus,
                p3: 1,
                p4: "İşlem Uyarısı",
                p5: "İşlemi Onaylamak istediğinizden eminmisiniz ?",
              }])
              setmodalIslemOnay(true)
              return
            }
            alert("yetkisiz giriş")

          }} />
      </>
    } else {

      let msg = getFieldName(kullanicilar, user, columns.user_name)
      if (onayStatus === 2) {
        msg = "Reddedildi -> " + msg
      }

      return <>
        <LabelNormalTwo lWd='37%' wd={20} mb={20} label1={headerStr} label2={msg + "\n" + date} colors__={onayStatus !== 2 ? colors_.color_green : colors_.color_red}></LabelNormalTwo >
      </>
    }

  }

  function userBtnDel() {
    if (user_rol(usersR) === roles.rol_S_Sefi_ || user_rol(usersR) === roles.rol_S_Mhsb_ || user_rol(usersR) === roles.rol_Admin_) {
      return true
    } else {
      return false
    }
  }

  async function kayitSil(item) {

    setTimeout(async () => {
      setLoading(true)
      const resp = await setDellGlobalGet(urls.odeme_sil + item.id)
      setLoading(false)
      setmodalalertmsg(resp.msg)
      setmodalalert(true)
    }, 100);
  }

  const onRefresh = () => {
    setRefreshing(true)
    setTimeout(() => {
      getOperation(pageLink)
    }, 2000)
  };

  function setmoney(params) {
    const options = { maximumFractionDigits: 2 }
    const formattedNumber = Intl.NumberFormat("en-TR", options).format(params);
    return formattedNumber
  }

  function getFiles(item) {
    // console.log(item);
    if (item.length > 0) {
      const item_ = JSON.parse(item)
      return item_.map((item, index) => {
        // console.log(item);
        return <TouchableOpacity key={index} style={{ marginBottom: 10, borderRadius: 3, borderWidth: 0.5, height: 40, paddingLeft: 5, flexDirection: 'row', width: '100%', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ width: Dimensions.get('window').width - 100, textAlign: 'left' }}>{strParser(item['dosya_yolu'].split('/')[1], 29)}</Text>
          <View style={{ borderWidth: 0.5, height: 40, paddingLeft: 5, flexDirection: 'row', width: 70, justifyContent: 'center', alignItems: 'center' }}>
            <TouchableOpacity onPress={() => {

              const fileUrl = urls.remotefilepath + item['dosya_yolu']

              if (item['dosya_turu'].includes('image')) {
                setdinamiklink(fileUrl)
                setmodalZoom(true)
              } else {

                // const driveAppUrl = 'https://drive.google.com/viewerng/viewer?embedded=true&url=' + encodeURIComponent(fileUrl);
                // const driveAppUrl = "https://alpuygulama.com/pdf/" + dinamikDataid + "/" + index;
                // console.log(driveAppUrl)
                // Platform.OS === 'android' ? Linking.openURL(driveAppUrl) : Linking.openURL(fileUrl)
                Linking.openURL("https://alpuygulama.com/pdf/" + dinamikDataid + "/" + index)
              }
            }}>
              <Text style={{ textAlign: 'center', textDecorationLine: 'underline' }}>Gör</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      })

    }
  }

  function redSonuclari(item, targetDest) {
    if (item[targetDest + "_onay"] === "2") {
      return <View style={{ borderColor: 'red', marginBottom: 10, width: '100%', justifyContent: 'center', alignItems: 'flex-start', borderRadius: 4, borderWidth: 1, opacity: 0.7, padding: 5 }}>
        <Text style={{ color: 'red', fontWeight: '500', width: '100%', textAlign: 'left' }}>Reddedildi : {getFieldName(kullanicilar, item[targetDest + "_onay_kadi"], columns.user_name)}</Text>
        <Text style={{ color: 'red', fontWeight: '500', width: '100%', textAlign: 'left' }}>Sebep : {item[targetDest + "_red_sebep"]}</Text>
      </View>
    }
  }

  function tutarClear() {
    setodemeDetay((prevstate) => prevstate.filter((item_) => {

      if (item_.id === tutarRevizeDinamikId) {
        item_['tutar'] = tutarRevizeDinamik
        item_['eskiTutar'] = tutarRevizeDinamikEski
      }

      setTutarRevizeDinamik("")
      setTutarRevizeDinamikEski(null)
      setTutarRevizeDinamikId(0)

      return item_
    }))
  }

  const addClick = useCallback(() => { dispatch(ActionsReducer_.set_odeme([{ status: true }])) }, [])

  const onChangeText = useCallback((text) => {
    const { data_ } = searchState(text, columns.santiye_ad, odemelerList)
    setFilteredDataSource(data_)
    setSearch(text)
  }, [search])

  const onayListColor = (status) => {
    switch (status) {
      case 0:
        return colors_.color_black
      case 1:
        return colors_.color_green
      case 2:
        return colors_.color_red
      case 3:
        return colors_.color_green
    }
  }

  const onayList = (item) => {
    return <View style={{ width: '100%', justifyContent: 'space-between' }}>
      <Text style={{
        marginBottom: 10,
        fontSize: lblSize.labelSizeSm,
        color: colors_.color_black,
        fontWeight: '500'
      }}>Onaylar</Text>

      <View style={{ justifyContent: 'flex-start', alignItems: 'center', width: '100%' }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: 10, }}>
          <Text style={{ fontSize: 11, color: colors_.color_black, fontWeight: '500', color: onayListColor(Number(item[columns.santiye_onay])) }}>{rolesTag.rol_S_Mhsb_}</Text>
          <Text style={{ fontSize: 11, color: colors_.color_black, fontWeight: '500', color: onayListColor(Number(item[columns.santiyesefi_onay])) }}>{rolesTag.rol_S_Sefi_}</Text>
          <Text style={{ fontSize: 11, color: colors_.color_black, fontWeight: '500', color: onayListColor(Number(item[columns.teknikofis_onay])) }}>{rolesTag.rol_T_Ofis_}</Text>
          <Text style={{ fontSize: 11, color: colors_.color_black, fontWeight: '500', color: onayListColor(Number(item[columns.satinalma_onay])) }}>{rolesTag.rol_Satin_Alma_}</Text>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: 10, }}>
          <Text style={{ fontSize: 11, color: colors_.color_black, fontWeight: '500', color: onayListColor(Number(item[columns.yonetim1_onay])) }}>{rolesTag.rol_Yntm_1_}</Text>
          <Text style={{ fontSize: 11, color: colors_.color_black, fontWeight: '500', color: onayListColor(Number(item[columns.yonetim2_onay])) }}>{rolesTag.rol_Yntm_2_}</Text>
          <Text style={{ fontSize: 11, color: colors_.color_black, fontWeight: '500', color: onayListColor(Number(item[columns.yonetim3_onay])) }}>{rolesTag.rol_Yntm_3_}</Text>
          <Text style={{ fontSize: 11, color: colors_.color_black, fontWeight: '500', color: onayListColor(Number(item[columns.finans_onay])) }}>{rolesTag.rol_Finans_}</Text>
        </View>
      </View>
    </View>
  }

  const flatCard = (item) => {
    return <LCard key={item.id}>

      <LabelDetails imageStatus={user_rol(usersR) === roles.rol_I_ ? false : true} label1={"Ödeme Talep Formu"} onClick={() => {
        // alert("ok")
        // setDetails_(pd => ({ ...pd, apply: !pd.apply }))
        setDinamikData([item])
        setmodalyesnoupdatedel(true)
      }} />

      {line()}

      {/* <Button onPress={onToggleSnackBar} title="Show Snackbar" style={{ borderRadius: 4, width: 100, backgroundColor: colors_.color_theme }} labelStyle={{ color: 'yellow' }} /> */}

      {/* <Snackbar></Snackbar> */}

      <LabelNormalTwo lWd='25%' label1={"Proje Adı"} label2={item[columns.proje][columns.santiye_ad]} colors__={colors_.color_theme}></LabelNormalTwo>
      <LabelNormalTwo lWd='25%' label1={"Firma Adı"} label2={item[columns.firma][columns.firma_ad]} colors__={colors_.color_theme}></LabelNormalTwo>
      <LabelNormalTwo lWd='50%' label1={"Talep Tarihi"} label2={item[columns.odemeler_talep_tarihi]} colors__={colors_.color_theme}></LabelNormalTwo>
      <LabelNormalTwo lWd='50%' label1={"Talebi Oluşturan"} label2={item[columns.talebi_olusturan_user][columns.user_name]} colors__={colors_.color_theme}></LabelNormalTwo>
      <LabelNormalTwo lWd='40%' label1={"Ödeme Yapılacak Firma"} label2={firmalarigetir(item)} colors__={colors_.color_theme}></LabelNormalTwo>

      {(user_rol(usersR) === roles.rol_Yntm_3_ || user_rol(usersR) === roles.rol_I_) && onayList(item[columns.odeme_onay])}

      <LabelNormalTwo lWd='50%' label1={"Tutar"} label2={setmoney(toplamlarigetir(item)) + " TL"} colors__={colors_.color_theme}></LabelNormalTwo>
      <View style={{ marginBottom: -10, marginRight: -20, width: '100%', flexDirection: 'row', justifyContent: 'flex-end' }}>
        <BtnTwo label={"Detaylı Gör"} onClick={() => {
          if (item[columns.files] !== "" && item[columns.files] !== null) {
            setodemeDetayFiles(item[columns.files])
          } else {
            setodemeDetayFiles([])
          }
          setDinamikDataid(item.id)
          setodemeOnay(item[columns.odeme_onay])
          setodemeDetay(item[columns.odeme_part])
          setdetails(true)
        }}></BtnTwo>
      </View>

    </LCard>
  }

  const notifyCard = useCallback((item, notification) => {
    return <LCard>

      <LabelNormal label1={"Uyarı : " + notification.title} fw='normal' fontsize={lblSize.labelSizeSmX} op={compOpacity.opac} mb={10}></LabelNormal>
      <LabelNormal cb='red' label1={"Mesaj : " + notification.body} fw='normal' fontsize={lblSize.labelSizeSmX} op={compOpacity.opac} mb={20}></LabelNormal>

      <LabelDetails imageStatus={false} label1={"Ödeme Talep Formu"} onClick={() => {
        setDinamikData([item])
        setmodalyesnoupdatedel(true)
      }} />

      {line()}


      <LabelNormalTwo lWd='25%' label1={"Proje Adı"} label2={item[columns.proje][columns.santiye_ad]} colors__={colors_.color_theme}></LabelNormalTwo>
      <LabelNormalTwo lWd='25%' label1={"Firma Adı"} label2={item[columns.firma][columns.firma_ad]} colors__={colors_.color_theme}></LabelNormalTwo>
      <LabelNormalTwo lWd='50%' label1={"Talep Tarihi"} label2={item[columns.odemeler_talep_tarihi]} colors__={colors_.color_theme}></LabelNormalTwo>
      <LabelNormalTwo lWd='50%' label1={"Talebi Oluşturan"} label2={item[columns.talebi_olusturan_user][columns.user_name]} colors__={colors_.color_theme}></LabelNormalTwo>
      <LabelNormalTwo lWd='40%' label1={"Ödeme Yapılacak Firma"} label2={firmalarigetir(item)} colors__={colors_.color_theme}></LabelNormalTwo>

      {(user_rol(usersR) === roles.rol_Yntm_3_ || user_rol(usersR) === roles.rol_I_) && onayList(item[columns.odeme_onay])}

      <LabelNormalTwo lWd='50%' label1={"Tutar"} label2={setmoney(toplamlarigetir(item)) + " TL"} colors__={colors_.color_theme}></LabelNormalTwo>

      <View style={{ marginBottom: -12, width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>

        <View style={{ flex: 1, left: -10 }}>
          <BtnTwoLeft wd={100} label={"Kapat"} onClick={() => {
            setModalOdemeNotification(false)
          }}></BtnTwoLeft>
        </View>

        <View style={{ right: -10, flex: 1, justifyContent: 'flex-end', flexDirection: 'row' }}>
          <BtnTwo wd={100} label={"Detaylı Gör"} onClick={() => {
            if (item[columns.files] !== "" && item[columns.files] !== null) {
              setodemeDetayFiles(item[columns.files])
            } else {
              setodemeDetayFiles([])
            }
            setDinamikDataid(item.id)
            setodemeOnay(item[columns.odeme_onay])
            setodemeDetay(item[columns.odeme_part])
            setdetails(true)
          }}></BtnTwo>
        </View>

      </View>
    </LCard >
  }, [dinamikDataOdeme])

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirm = (date) => {
    setCekVadeRevizeNew(moment(date).format(dateFormat))
    setodemeDetay((prevstate) => prevstate.filter((item_) => {

      if (item_.id === cekRevizeDinamikId) {
        item_['cek_vade'] = moment(date).format(dateFormat)
      }

      return item_
    }))
    hideDatePicker();
  }

  return <SafeAreaView style={style_.viewParent}>

    <LActionBar add={userBtnAdd(usersR)} navigation={navigation} label={drawerLabel.OdemeListesi} addClick={addClick} />

    <View style={style_.containerBody}>

      <View style={{ alignItems: 'flex-end', justifyContent: 'flex-end', width: '100%', height: (user_rol(usersR) !== roles.rol_Admin_ && user_rol(usersR) !== roles.rol_I_) ? 90 : 60 }}>

        <InputBoxSearch searchParamA={"Proje Ara"} searchValue={search} searchFunc={onChangeText} />

        {(user_rol(usersR) !== roles.rol_Admin_ && user_rol(usersR) !== roles.rol_I_) && <OdemelerTop dataSize={loading_ ? 0 : filteredDataSource.length} e_={toplabelStat[4].data} a_={toplabelStat[0].data} b_={toplabelStat[1].data} c_={toplabelStat[2].data} d_={toplabelStat[3].data} ce_={() => { topClick(4) }} ca_={() => { topClick(0) }} cb_={() => { topClick(1) }} cc_={() => { topClick(2) }} cd_={() => { topClick(3) }} ></OdemelerTop>}

      </View>


      <View style={style_.containerFlat}>

        {!loading_ && filteredDataSource.length === 0 && !refreshing && <DataNull />}

        {
          filteredDataSource && <FlatList
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            data={filteredDataSource}
            style={{ flex: 1, width: '100%' }}
            renderItem={({ item, index }) => {
              return flatCard(item)
            }}
            keyExtractor={item => item.id}
            ListHeaderComponent={() => <></>}
            ListFooterComponent={() => <></>}
          />
        }

      </View>

      {/* <Snackbar
        style={{ height: 250, backgroundColor: colors_.color_theme }}
        duration={2000}
        visible={visible}
        onDismiss={onDismissSnackBar}
        action={{
          label: 'Undo',
          onPress: () => {
            // Undo something
          },
        }}
      >
        This is a Snackbar
      </Snackbar> */}

    </View>

    {loading_ && < Prp txt={lang_.loading} />}

    <Modal
      transparent={true}
      animationType="slide"
      visible={details}
      onRequestClose={() => { }}>

      <SafeAreaView style={style_.viewContainer}>

        <LActionBarDetails navigation={() => {
          tutarClear()
          setTutarRevize((item) => { return false })
          setdetails(false)
        }} label={drawerLabel.DetayOdeme} />

        <View style={{ backgroundColor: colors_.color_white, alignContent: 'center', alignItems: 'center', padding: 10, width: '100%', height: '100%' }}>

          <LCard >
            <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text>Onaylama</Text>
              <View style={{ width: 60 }}>
                <BtnOne h={30} label={"Seç"} onClick={() => {
                  // setdetails(false)
                  setTimeout(() => {
                    setdetailsApply(true)
                  }, 200);
                }}></BtnOne>
              </View>
            </View>
          </LCard>

          <ScrollView nestedScrollEnabled={true} scrollIndicatorInsets={{ right: 1 }} style={{ width: '100%', marginBottom: 50 }}>

            {line()}

            {redSonuclari(odemeOnay, roles.rol_Finans_)}
            {redSonuclari(odemeOnay, roles.rol_Mali_Kontrol_)}
            {redSonuclari(odemeOnay, roles.rol_S_Mhsb_)}{/* santiye-muhasebe */}
            {redSonuclari(odemeOnay, roles.rol_S_Sefi_)}
            {redSonuclari(odemeOnay, roles.rol_Satin_Alma_)}
            {redSonuclari(odemeOnay, roles.rol_T_Ofis_)}
            {redSonuclari(odemeOnay, roles.rol_Yntm_1_)}
            {redSonuclari(odemeOnay, roles.rol_Yntm_2_)}
            {redSonuclari(odemeOnay, roles.rol_Yntm_3_)}

            <LabelNormal mb={10} fontsize={lblSize.labelSizeSm} label1={"Ödeme Detayları"}></LabelNormal>

            {odemeDetayFiles.length > 0 && <LabelNormal cb={colors_.color_theme} mb={10} fontsize={lblSize.labelSizeSm} label1={"Dosyalar"}></LabelNormal>}

            {
              getFiles(odemeDetayFiles)
            }

            {

              odemeDetay && odemeDetay.map((item, index) => {

                return <View style={{ marginBottom: 15, borderBottomWidth: 0.5 }} key={item.id}>

                  <LabelNormal mb={10} cb={colors_.color_theme} fontsize={14} label1={(index + 1) + ". Ödeme"} onClick={() => { alert('details') }}></LabelNormal>
                  <LabelNormalTwo lWd='40%' wd={25} label1={"Ödeme Türü"} label2={item[columns.odemeDetay_odeme_turu]} colors__={colors_.color_theme}></LabelNormalTwo>
                  <LabelNormalTwo lWd='40%' wd={25} label1={"Masraf Departmanı"} label2={getFieldName(departmanlar, Number(item[columns.odemeDetay_masraf_departmani]), columns.departman_adi)} colors__={colors_.color_theme}></LabelNormalTwo>
                  <LabelNormalTwo lWd='40%' wd={25} label1={"Masraf Merkezi"} label2={getFieldName(masraflar, item[columns.odemeDetay_masraf_merkezi], columns.masraf_adi)} colors__={colors_.color_theme}></LabelNormalTwo>
                  <LabelNormalTwo lWd='40%' wd={25} label1={"Ödeme Yapılacak Şahıs/Firma"} label2={item[columns.odemeDetay_alici_unvan]} colors__={colors_.color_theme}></LabelNormalTwo>
                  <LabelNormalTwo lWd='20%' wd={25} label1={"Banka"} label2={item[columns.odemeDetay_banka_adi]} colors__={colors_.color_theme}></LabelNormalTwo>
                  <LabelNormalTwo lWd='20%' wd={25} label1={"IBAN"} label2={item[columns.odemeDetay_alici_iban]} colors__={colors_.color_theme}></LabelNormalTwo>

                  {(item[columns.odemeDetay_odeme_turu] === "cek" && !cekRevize) && <LabelNormalTwo lWd='20%' wd={25} label1={"Çek Vade"} label2={item[columns.odemeDetay_cek_vade]} colors__={colors_.color_theme}></LabelNormalTwo>}
                  {(item[columns.odemeDetay_odeme_turu] === "cek" && !cekRevize) && <LabelNormalTwo lWd='20%' wd={25} label1={"Çek No"} label2={item[columns.odemeDetay_cek_no]} colors__={colors_.color_theme}></LabelNormalTwo>}

                  {item[columns.odemeDetay_odeme_turu] === "cek" && cekRevize && cekRevizeDinamikId === item[columns.id] && <>

                    <LabelNormal label1={"Çek Tarihi Seçiniz"} fontsize={lblSize.labelSizeSmX} op={compOpacity.opac} ></LabelNormal>

                    <TouchableOpacity style={{ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', paddingLeft: 14, width: '100%', height: 40, borderRadius: 5, borderColor: colors_.color_silver_bold, marginBottom: 15, top: 5, borderWidth: 1 }}
                      onPress={() => {
                        setDatePickerVisibility(true)
                      }}>
                      <Text>
                        {
                          item[columns.odemeDetay_cek_vade] === "" ? moment(new Date()).format(dateFormat) : item[columns.odemeDetay_cek_vade]
                        }
                      </Text>
                      <DateTimePickerModal
                        isVisible={isDatePickerVisible}
                        mode="date"
                        onConfirm={handleConfirm}
                        onCancel={hideDatePicker}
                        locale="tr"
                      />
                    </TouchableOpacity>

                  </>

                  }

                  {item[columns.odemeDetay_odeme_turu] === "cek" && cekRevize && cekRevizeDinamikId === item[columns.id] && <InputBoxNormal label={"Çek Numarası"} inputOct={(val) => { setCekRevizeNew(val) }} inputvalue={cekRevizeNew}></InputBoxNormal>}

                  {
                    (user_rol(usersR) === roles.rol_Admin_ || user_rol(usersR) === roles.rol_Finans_) && item[columns.odemeDetay_odeme_turu] === "cek" && <View style={{ top: 10, marginBottom: 20, flexDirection: 'row', width: '100%', justifyContent: 'space-between', alignContent: 'space-between', alignItems: 'center' }}>
                      <TouchableOpacity style={{ width: 150, borderRadius: 5, backgroundColor: colors_.color_theme, justifyContent: 'center', alignItems: 'center', height: 30 }} onPress={async () => {

                        if (!cekRevize) {

                          setCekRevizeDinamikId(item[columns.id])

                          setCekVadeRevizeNew(item[columns.odemeDetay_cek_vade])
                          setCekRevizeNew(item[columns.odemeDetay_cek_no])

                          setCekRevize(!cekRevize)

                        } else {

                          if (cekRevizeDinamikId !== item[columns.id]) {
                            return
                          }

                          setodemeDetay((prevstate) => prevstate.filter((item_) => {

                            if (item_.id === cekRevizeDinamikId) {
                              item_['cek_vade'] = cekVadeRevizeNew
                              item_['cek_no'] = cekRevizeNew
                            }

                            return item_
                          }))

                          setCekRevize(!cekRevize)

                          setLoadingLira(true)

                          let resp = await setCekRevize_(usersToken, cekRevizeNew, cekVadeRevizeNew, cekRevizeDinamikId, urls.odeme_cek_revize)

                          if (Number(resp.sonuc) === 1) {
                            setFilteredDataSource(odemelerList)
                          }

                          const msg = resp.msg

                          resp = await getIslemler(getLink(pageLink))

                          setOdemelerList(() => { return resp[0][columns.record] })
                          setFilteredDataSource(() => { return resp[0][columns.record] })

                          setLoadingLira(false)

                          setTimeout(() => {
                            setmodalalertmsglira(msg)
                            setmodalalertlira(true)
                          }, 100);
                          // console.log("resp : ", resp);
                        }
                      }}>
                        <Text style={{ width: '100%', color: 'white', textAlign: 'center' }}>{(cekRevize && cekRevizeDinamikId === item[columns.id]) ? "Çek Bilgileri Kaydet" : "Çek Bilgileri Düzenle"}</Text>
                      </TouchableOpacity>
                      {
                        (cekRevize && cekRevizeDinamikId === item[columns.id]) && <TouchableOpacity style={{ width: 100, borderRadius: 5, backgroundColor: colors_.color_blue, justifyContent: 'center', alignItems: 'center', height: 30 }} onPress={() => {
                          setCekRevizeDinamikId(0)
                          setCekRevizeNew("")
                          setCekRevize(!cekRevize)
                        }}>
                          <Text style={{ width: '100%', color: 'white', textAlign: 'center' }}>Vazgeç</Text>
                        </TouchableOpacity>
                      }
                    </View>
                  }

                  {/* //ödeme  */}

                  {/* <LabelNormalTwo lWd='40%' wd={25} label1={"Ödeme Tutarı"} label2={setmoney(item[columns.odemeDetay_tutar])} colors__={colors_.color_theme}></LabelNormalTwo> */}
                  <View style={{ marginBottom: 5, flexDirection: 'row', width: '100%', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={{ fontSize: lblSize.labelSizeSm, color: colors_.color_white, fontWeight: '500', alignItems: 'flex-start', opacity: 0.9, textAlign: 'left', color: colors_.color_lbl1 }}>Ödeme Tutarı</Text>
                    {
                      item[columns.eskiTutar] && <Text style={{ textDecorationLine: 'line-through', color: 'red' }}>
                        {setmoney(item[columns.eskiTutar].replace(/\./g, ""))} TL</Text>
                    }
                    <Text style={{ fontSize: lblSize.labelSizeSm, fontWeight: '500', color: colors_.color_theme }}>
                      {setmoney(odemeDetay[index][columns.odeme_part_tutar].replace(/\./g, ""))} TL
                    </Text>
                  </View>

                  {
                    (tutarRevize && tutarRevizeDinamikId === item[columns.id]) && <View style={{ top: 10, marginBottom: 10, width: '100%', height: 40, justifyContent: 'center', alignItems: 'center', borderRadius: 5, borderWidth: 0.5, borderColor: colors_.color_silver_bold }}>
                      <TextInputMask style={{ left: 10, width: '100%' }}
                        type={'money'}
                        options={
                          {
                            maskType: 'BRL',
                            precision: 0,
                            separator: ',',
                            delimiter: '.',
                            unit: '',
                            withDDD: true,
                            signPosition: 'beforePrefix'
                          }
                        }

                        value={odemeDetay[index][columns.odemeDetay_tutar]}
                        onChangeText={text => {
                          setodemeDetay((prevstate) => prevstate.filter((item_) => {
                            if (item_.id === item.id) {
                              item_['tutar'] = text
                            }
                            return item
                          }))
                        }}
                      />

                    </View>
                  }

                  {
                    (user_rol(usersR) === roles.rol_Admin_ || user_rol(usersR) === roles.rol_Yntm_1_ || user_rol(usersR) === roles.rol_Yntm_2_ || user_rol(usersR) === roles.rol_Yntm_3_) && <View style={{ top: 10, marginBottom: 20, flexDirection: 'row', width: '100%', justifyContent: 'space-between', alignContent: 'space-between', alignItems: 'center' }}>
                      <TouchableOpacity style={{ width: 150, borderRadius: 5, backgroundColor: colors_.color_theme, justifyContent: 'center', alignItems: 'center', height: 30 }} onPress={async () => {

                        if (!tutarRevize) {

                          setTutarRevizeDinamik(item[columns.odeme_part_tutar])
                          setTutarRevizeDinamikEski(item[columns.eskiTutar])
                          setTutarRevizeDinamikId(item[columns.id])

                          setodemeDetay((prevstate) => prevstate.filter((item_) => {
                            if (item_.id === item.id) {
                              item_["eskiTutar"] = item.tutar
                            }
                            return item
                          }))

                          setTutarRevize(!tutarRevize)

                        } else {

                          if (tutarRevizeDinamikId !== item[columns.id]) {
                            return
                          }

                          setLoadingLira(true)

                          let resp = await setTutarRevize_(usersToken, item[columns.id], odemeDetay[index][columns.odeme_part_tutar], "00", urls.odeme_tutar_revize)

                          if (Number(resp.sonuc) === 1) {
                            setFilteredDataSource(odemelerList)
                          }

                          const msg = resp.msg

                          resp = await getIslemler(getLink(pageLink))

                          setOdemelerList(() => { return resp[0][columns.record] })
                          setFilteredDataSource(() => { return resp[0][columns.record] })

                          setLoadingLira(false)

                          setTimeout(() => {
                            setmodalalertmsglira(msg)
                            setmodalalertlira(true)
                          }, 100);
                          // console.log("resp : ", resp);

                          setTutarRevize(!tutarRevize)
                        }
                      }}>
                        <Text style={{ width: '100%', color: 'white', textAlign: 'center' }}>{(tutarRevize && tutarRevizeDinamikId === item[columns.id]) ? "Ödeme Tutar'ı Kaydet" : "Ödeme Tutar'ı Düzenle"}</Text>
                      </TouchableOpacity>
                      {
                        (tutarRevize && tutarRevizeDinamikId === item[columns.id]) && <TouchableOpacity style={{ width: 100, borderRadius: 5, backgroundColor: colors_.color_blue, justifyContent: 'center', alignItems: 'center', height: 30 }} onPress={() => {
                          tutarClear()
                          setTutarRevize(!tutarRevize)
                        }}>
                          <Text style={{ width: '100%', color: 'white', textAlign: 'center' }}>Vazgeç</Text>
                        </TouchableOpacity>
                      }
                    </View>
                  }

                  <LabelNormalTwo lWd='40%' wd={25} label1={"Ödeme Açıklaması"} label2={item[columns.odemeDetay_aciklama]} colors__={colors_.color_theme}></LabelNormalTwo>

                </View>
              })
            }

            {line()}

            {
              // console.log("odemeOnay[user_rol(usersR)] : ",odemeOnay[user_rol(usersR)])
            }


          </ScrollView>

        </View>

      </SafeAreaView>

      <Modal
        transparent={true}
        animationType="slide"
        visible={detailsApply}
        onRequestClose={() => { }}>
        <SafeAreaView style={style_.viewContainer}>

          <LActionBarDetails fw='bold' navigation={() => {
            setdetailsApply(false)
          }} label={drawerLabel.Onayla} />

          <View style={{ backgroundColor: colors_.color_white, alignContent: 'center', alignItems: 'center', padding: 10, width: '100%', height: '100%' }}>

            {getOnay(rolesTag.rol_S_Mhsb_, roles.rol_S_Mhsb_, user_rol(usersR), Number(odemeOnay[columns.santiye_onay]), odemeOnay[columns.santiye_onay_kadi], odemeOnay[columns.santiye_onay_tarih], 0)}
            {getOnay(rolesTag.rol_S_Sefi_, roles.rol_S_Sefi_, user_rol(usersR), Number(odemeOnay[columns.santiyesefi_onay]), odemeOnay[columns.santiyesefi_onay_kadi], odemeOnay[columns.santiyesefi_onay_tarih], 0)}
            {getOnay(rolesTag.rol_T_Ofis_, roles.rol_T_Ofis_, user_rol(usersR), Number(odemeOnay[columns.teknikofis_onay]), odemeOnay[columns.teknikofis_onay_kadi], odemeOnay[columns.teknikofis_onay_tarih], 0)}
            {getOnay(rolesTag.rol_Satin_Alma_, roles.rol_Satin_Alma_, user_rol(usersR), Number(odemeOnay[columns.satinalma_onay]), odemeOnay[columns.satinalma_onay_kadi], odemeOnay[columns.satinalma_onay_tarih], 0)}
            {getOnay(rolesTag.rol_Mali_Kontrol_, roles.rol_Mali_Kontrol_, user_rol(usersR), Number(odemeOnay[columns.malikontrol_onay]), odemeOnay[columns.malikontrol_onay_kadi], odemeOnay[columns.malikontrol_onay_tarih], 0)}
            {getOnay(rolesTag.rol_Yntm_1_, roles.rol_Yntm_1_, user_rol(usersR), Number(odemeOnay[columns.yonetim1_onay]), odemeOnay[columns.yonetim1_onay_kadi], odemeOnay[columns.yonetim1_onay_tarih], 1)}
            {getOnay(rolesTag.rol_Yntm_2_, roles.rol_Yntm_2_, user_rol(usersR), Number(odemeOnay[columns.yonetim2_onay]), odemeOnay[columns.yonetim2_onay_kadi], odemeOnay[columns.yonetim2_onay_tarih], 2)}
            {getOnay(rolesTag.rol_Yntm_3_, roles.rol_Yntm_3_, user_rol(usersR), Number(odemeOnay[columns.yonetim3_onay]), odemeOnay[columns.yonetim3_onay_kadi], odemeOnay[columns.yonetim3_onay_tarih], 3)}
            {getOnay(rolesTag.rol_Finans_, roles.rol_Finans_, user_rol(usersR), Number(odemeOnay[columns.finans_onay]), odemeOnay[columns.finans_onay_kadi], odemeOnay[columns.finans_onay_tarih], 0)}

            {/* </View> */}
          </View>
        </SafeAreaView>

        {islemdetay.length > 0 && <ModalYesNo
          label1={islemdetay[0]['p4']}
          label2={islemdetay[0]['p5']}
          loading={modalIslemOnay}
          btnNo={() => {
            setmodalIslemOnay(false)
          }}
          btnYes={() => {
            setmodalIslemOnay(() => {
              islemOnay()
              return false
            })
          }}></ModalYesNo>}

        {islemdetay.length > 0 && <Modal
          transparent={true}
          animationType="fade"
          visible={modalIslemOnayRed}
          onRequestClose={() => { }}>
          <View style={style_.modalBackground}>
            <View style={style_.activityIndicatorWrapper}>

              <View style={{ width: '100%', padding: 5, justifyContent: 'space-around' }}>
                <InputBoxNormal mt={true} label={"Reddedilme Sebebi"} inputOct={(val) => {
                  val.length === 0 ? setredSebebilabel("Lütfen geçerli bir Red sebebi yazınız !") : setredSebebilabel("")
                  setredSebebi(val)
                }} inputvalue={redSebebi}></InputBoxNormal>
                <Text style={{ fontWeight: '500', fontSize: lblSize.labelSizeSmX, color: colors_.color_red, width: '100%', textAlign: 'center', marginBottom: 10 }}>{redSebebilabel}</Text>
              </View>

              <View style={{ width: '80%', height: 100, justifyContent: 'space-between' }}>

                <BtnOne h={40} label={"Onayla"} onClick={() => {
                  if (redSebebi === "") {
                    setredSebebilabel("Lütfen geçerli bir Red sebebi yazınız !")
                    return
                  }
                  setmodalIslemOnayRed(false)
                  setTimeout(() => {
                    islemOnay()
                  }, 100);

                }} />

                <BtnOne txtColor={colors_.color_black} bgColor={colors_.color_transparent} h={40} label={"Vazgeç"} onClick={() => {
                  setmodalIslemOnayRed(false)
                }} />

              </View>

            </View>
          </View>
        </Modal>
        }

      </Modal>

      <Modal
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
              <BtnOne h={40} label={"Kapat"} onClick={() => { setmodalZoom(false) }}></BtnOne>
            </View>
          </View>

        </SafeAreaView>
      </Modal>

      {loading_Lira && < Prp txt={lang_.loading} />}

      <ModalAlert loading={modalalertlira} label1={modalalertmsglira} btnOk={() => {
        setmodalalertlira(false)
      }}></ModalAlert>

    </Modal >

    {
      dinamikDataOdeme.length > 0 && <Modal
        transparent={true}
        style={{ position: 'absolute' }}
        animationType="fade"
        visible={modalOdemeNotification}
        onRequestClose={() => { }}>

        <SafeAreaView style={{ backgroundColor: "rgba(0, 0, 0, 0.5)", width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center', padding: 10 }}>
          {dinamikDataOdeme.length > 0 && notifyCard(dinamikDataOdeme[0], dinamikDataNotification)}
        </SafeAreaView>
      </Modal>
    }

    <ModalUpdDel
      add={userBtnDel()}
      updatebtn={false}
      loading={modalyesnoupdatedel}
      btnUpdate={() => { }}
      btnDelete={() => {
        setmodalyesnoupdatedel(false)
        setTimeout(() => {
          setmodalyesno(true)
        }, 200);
      }}
      btnCancel={() => { setmodalyesnoupdatedel(false) }} ></ModalUpdDel>

    <ModalYesNo
      loading={modalyesno}
      btnNo={() => {
        if (islemdetay.length > 0) {
          setislemdetay(() => { return [] })
        }
        setmodalyesno(false)
      }}
      btnYes={() => {
        setmodalyesno(false)
        kayitSil(dinamikData[0])
      }}></ModalYesNo>

    <ModalAlert loading={modalalert} label1={modalalertmsg} btnOk={() => {
      setmodalalert(false)
      setTimeout(() => {
        setLoading(true)
        getOperation(pageLink)
      }, 200);
    }}></ModalAlert>

  </SafeAreaView >

}

export default App;
