import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Modal, ScrollView, Linking, Dimensions, Platform, RefreshControl, TouchableOpacity } from 'react-native';
import LActionBar from "../components/LActionBar";
import LActionBarDetails from "../components/LActionBarDetails";
import ImageViewer from 'react-native-image-zoom-viewer';

import Prp from "../components/Prp";
import { drawerLabel } from '../staticData/tablesModel';
import { lang_ } from '../staticData/tr';
import OdemelerTop from "../components/OdemelerTop";
import InputBoxSearch from "../components/InputBoxSearch";
import { imagesearch } from '../staticData/ImagePath';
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
import DataNull from "../components/DataNull";
import InputBoxNormal from "../components/InputBoxNormal";

import { colors_ } from '../staticData/ColorStyle';
import { line } from '../components/Line';
import { compBorder, lblSize } from '../staticData/SizeStyle';
import { columns } from '../config/ApiTablesCol';
import { getFieldName, getIslemler, setDellGlobalGet, setOdemeOnay } from '../config/ApiHelper';
import { linkPrefix, urls } from '../config/ApiUrl';
import { useDispatch, useSelector } from 'react-redux';
import { rol_admin_, strParser, user_id, user_rol, user_token } from '../staticData/StaticVariableMethod';
import { ActionsReducer_ } from '../store/actionState/ActionsReducer';

const App = ({ navigation }) => {

  const { usersR } = useSelector(state => state.usersR);
  const { usersToken } = useSelector(state => state.usersToken);

  const [odemeDetay, setodemeDetay] = useState([])
  const [odemeDetayFiles, setodemeDetayFiles] = useState([])
  const [odemeOnay, setodemeOnay] = useState([])
  const [loading_, setLoading] = useState(false)
  const [toplabelStat, settoplabelStat] = useState([{ data: true }, { data: false }, { data: false }, { data: false }])
  const [details, setdetails] = useState(false)
  const [detailsApply, setdetailsApply] = useState(false)
  const [modalyesno, setmodalyesno] = useState(false)
  const [modalIslemOnay, setmodalIslemOnay] = useState(false)
  const [modalIslemOnayRed, setmodalIslemOnayRed] = useState(false)
  const [modalyesnoupdatedel, setmodalyesnoupdatedel] = useState(false)
  const [modalalert, setmodalalert] = useState(false)
  const [modalalertmsg, setmodalalertmsg] = useState("")
  const [dinamikData, setDinamikData] = useState([])

  const [search, setSearch] = React.useState("");
  const [redSebebi, setredSebebi] = React.useState("");
  const [redSebebilabel, setredSebebilabel] = React.useState("");
  const [filteredDataSource, setFilteredDataSource] = useState([]);

  const [odemelerList, setOdemelerList] = useState([]);

  const [departmanlar, setdepartmanlar] = useState([]);
  const [masraflar, setmasraflar] = useState([]);
  const [kullanicilar, setkullanicilar] = useState([]);

  const [islemdetay, setislemdetay] = useState([]);

  const odemeType = {
    odemeBekleyen: "/bekleyen",
    odemeOk: "/onayladiklarim",
    odemeRed: "/reddedilenler",
    odemeTamam: "/tamamlananlar",
    all: "/all"
  }

  const [pageLink, setPageLink] = useState("")

  useEffect(() => {

    const subscribeFocus = navigation.addListener('focus', async () => {
      setLoading(true)
      getOperation(user_rol(usersR) === rol_admin_ ? odemeType.all : odemeType.odemeBekleyen)
    })
    const subscribeBlur = navigation.addListener('blur', () => { })

    return () => {
      subscribeFocus()
      subscribeBlur()
    }

  }, [navigation])

  function getLink(params) {
    return linkPrefix + "odemeler/" + user_id(usersR) + params
  }

  useEffect(() => {

  }, [filteredDataSource])

  async function getOperation(linkNext) {
    setPageLink(linkNext)

    const resp = await getIslemler(getLink(linkNext))

    setOdemelerList(() => { return resp[0][columns.record] })
    setFilteredDataSource(() => { return resp[0][columns.record] })
    setmasraflar(() => { return resp[1] })
    setdepartmanlar(() => { return resp[2] })
    setkullanicilar(() => { return resp[3] })

    setLoading(() => { return false })

    if (islemdetay.length > 0) {
      setislemdetay(() => { return [] })
      // setmodalalertmsg(() => { return "İşlem onaylandı" })
      // setmodalalert(true)
    }

    setRefreshing(false);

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
    return { data_, text }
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

        // if (Number(resp[columns.sonuc]) === 0) {

        // }

        setmodalalertmsg(resp.msg)
        setmodalalert(true)

      } catch (error) {
        setLoading(false)
        //console.log("response... : ", error);
      }

    }, 200);

  }

  function getOnay(headerStr, rol_, rol_user, onayStatus, user, date, rolStatus) {

    if (onayStatus === 0) {
      return <>
        <LabelOptionsBtn
          opacity_={rol_ === rol_user || rol_user === rol_admin_ ? 1 : 0.4}
          label1={headerStr}
          onClickNo={() => {
            if (rol_ === rol_user || rol_user === rol_admin_) {
              setislemdetay([{
                p1: rol_,
                p2: rolStatus,
                p3: 0,
                p4: "İşlem Uyarısı",
                p5: "İşlemi Reddetmek istediğinizden eminmisiniz ?",
              }])
              setredSebebi("")
              setmodalIslemOnayRed(true)
            } else {
              alert("yetkisiz giriş")
            }

          }}
          onClickYes={() => {
            if (rol_ === rol_user || rol_user === rol_admin_) {
              setislemdetay([{
                p1: rol_,
                p2: rolStatus,
                p3: 1,
                p4: "İşlem Uyarısı",
                p5: "İşlemi Onaylamak istediğinizden eminmisiniz ?",
              }])

              setmodalIslemOnay(true)
            } else {
              alert("yetkisiz giriş")
            }
          }} />
      </>
    } else {

      let msg = getFieldName(kullanicilar, user, columns.user_name)
      if (onayStatus === 2) {
        msg = "Reddedildi -> " + msg
      }

      return <>
        <LabelNormalTwo wd={20} mb={20} label1={headerStr} label2={msg + "\n" + date} colors__={onayStatus === 1 ? colors_.color_green : colors_.color_red}></LabelNormalTwo >
      </>
    }

  }

  const dispatch = useDispatch()

  function userBtnAdd() {
    if (user_rol(usersR) === "santiye-sefi" || user_rol(usersR) === "santiye-muhasebe" || user_rol(usersR) === "mali-kontrol" || user_rol(usersR) === rol_admin_) {
      return true
    } else {
      return false
    }
  }

  function userBtnDel() {
    if (user_rol(usersR) === "santiye-sefi" || user_rol(usersR) === "santiye-muhasebe" || user_rol(usersR) === rol_admin_) {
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

  const [refreshing, setRefreshing] = useState(false); // Yenileme durumu

  const onRefresh = () => {

    setFilteredDataSource(() => {
      return []
    })
    setRefreshing(true)
    setTimeout(() => {
      getOperation(pageLink)
    }, 2000)
  };

  function getFiles(item) {
    // console.log(item);
    if (item.length > 0) {
      const item_ = JSON.parse(item)
      return item_.map((item, index) => {
        return <View key={index} style={{ marginBottom: 10, borderRadius: 3, borderWidth: 0.5, height: 40, paddingLeft: 5, flexDirection: 'row', width: '100%', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ width: Dimensions.get('window').width - 100, textAlign: 'left' }}>{strParser(item['dosya_yolu'].split('/')[1], 29)}</Text>
          <View style={{ borderWidth: 0.5, height: 40, paddingLeft: 5, flexDirection: 'row', width: 70, justifyContent: 'center', alignItems: 'center' }}>
            <TouchableOpacity onPress={() => {
              const pdfUrl = urls.remotefilepath + item['dosya_yolu'];
              const driveAppUrl = 'https://drive.google.com/viewerng/viewer?embedded=true&url=' + encodeURIComponent(pdfUrl);
              Platform.OS === 'android' ? Linking.openURL(driveAppUrl) : Linking.openURL(pdfUrl)
            }}>
              <Text style={{ textAlign: 'center', textDecorationLine: 'underline' }}>Gör</Text>
            </TouchableOpacity>
          </View>
        </View>
      })

    }
  }

  function redSonuclari(item, targetDest) {
    if (item[targetDest + "_onay"] === "2") {
      return <View style={{ borderColor:'red', marginBottom: 10, width: '100%', justifyContent: 'center', alignItems: 'flex-start', borderRadius: 4, borderWidth: 1,opacity:0.7, padding: 5 }}>
        <Text style={{ color:'red', fontWeight: '500', width: '100%', textAlign: 'left' }}>Reddedildi : {getFieldName(kullanicilar, item[targetDest + "_onay_kadi"], columns.user_name)}</Text>
        <Text style={{ color:'red', fontWeight: '500', width: '100%', textAlign: 'left' }}>Sebep : {item[targetDest + "_red_sebep"]}</Text>
      </View>
    }
  }

  return <View style={{ ...style_.viewContainer }}>

    <LActionBar add={userBtnAdd()} mb={user_rol(usersR) !== rol_admin_ ? compBorder.mrgBottomComplete : 0} navigation={navigation} label={drawerLabel.OdemeListesi} addClick={() => {
      // navigation.navigate(drawerName.OdemeEkle, { id: 0 })
      userBtnAdd() && dispatch(ActionsReducer_.set_odeme([{ status: true }]))
    }} />

    <View style={{ ...style_.viewParent }}>

      {user_rol(usersR) !== rol_admin_ && <OdemelerTop a_={toplabelStat[0].data} b_={toplabelStat[1].data} c_={toplabelStat[2].data} d_={toplabelStat[3].data} ca_={() => { topClick(0) }} cb_={() => { topClick(1) }} cc_={() => { topClick(2) }} cd_={() => { topClick(3) }} ></OdemelerTop>}

      <InputBoxSearch
        searchParamA={"Proje Ara"}
        searchValue={search} searchFunc={(text) => {
          const { data_, text_ } = searchState(text, columns.santiye_ad, odemelerList)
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
          style={{ width: '100%', marginBottom: user_rol(usersR) !== rol_admin_ ? 80 : 40 }}
          renderItem={({ item, index }) => {
            //console.log(item);
            return <>
              <LCard key={item.id}>

                <LabelDetails label1={"Ödeme Talep Formu"} onClick={() => {
                  setDinamikData([item])
                  setmodalyesnoupdatedel(true)
                }}>

                </LabelDetails>

                {line()}

                <LabelNormalTwo label1={"Proje Adı"} label2={strParser(item[columns.proje][columns.santiye_ad], 30)} colors__={colors_.color_theme}></LabelNormalTwo>
                <LabelNormalTwo label1={"Firma Adı"} label2={strParser(item[columns.firma][columns.firma_ad], 30)} colors__={colors_.color_theme}></LabelNormalTwo>
                <LabelNormalTwo label1={"Talep Tarihi"} label2={strParser(item[columns.odemeler_talep_tarihi], 30)} colors__={colors_.color_theme}></LabelNormalTwo>
                <LabelNormalTwo label1={"Talebi Oluşturan"} label2={strParser(item[columns.talebi_olusturan_user][columns.user_name], 30)} colors__={colors_.color_theme}></LabelNormalTwo>
                <LabelNormalTwo label1={"Ödeme Yapılacak Firma"} label2={firmalarigetir(item)} colors__={colors_.color_theme}></LabelNormalTwo>
                <LabelNormalTwo label1={"Toplam"} label2={toplamlarigetir(item)} colors__={colors_.color_theme}></LabelNormalTwo>

                <View style={{ marginBottom: -10, marginRight: -20, width: '100%', flexDirection: 'row', justifyContent: 'flex-end' }}>
                  <BtnTwo label={"Detaylı Gör"} onClick={() => {
                    if (item[columns.files] !== "" && item[columns.files] !== null) {
                      setodemeDetayFiles(item[columns.files])
                    } else {
                      setodemeDetayFiles([])
                    }
                    // console.log("item[columns.files] : ,", item[columns.files]);
                    // console.log("item[columns.files] : ,", odemeDetayFiles);

                    setodemeOnay(item[columns.odeme_onay])
                    setodemeDetay(item[columns.odeme_part])
                    setdetails(true)
                  }}></BtnTwo>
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
      visible={details}
      onRequestClose={() => { }}>

      <View style={{ ...style_.viewContainer, height: Platform.OS === 'ios' ? Dimensions.get('window').height - 70 : '100%', top: Platform.OS === 'ios' ? 50 : 0 }}>

        <LActionBarDetails navigation={() => { setdetails(false) }} label={drawerLabel.DetayOdeme} />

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

            {redSonuclari(odemeOnay, "finans")}
            {redSonuclari(odemeOnay, "malikontrol")}
            {redSonuclari(odemeOnay, "santiye")}
            {redSonuclari(odemeOnay, "satinalma")}
            {redSonuclari(odemeOnay, "teknikofis")}
            {redSonuclari(odemeOnay, "yonetim1")}
            {redSonuclari(odemeOnay, "yonetim2")}
            {redSonuclari(odemeOnay, "yonetim3")}

            <LabelNormal mb={10} fontsize={14} label1={"Ödeme Detayları"}></LabelNormal>

            {odemeDetayFiles.length > 0 && <LabelNormal cb={colors_.color_theme} mb={10} fontsize={14} label1={"Dosyalar"}></LabelNormal>}

            {
              getFiles(odemeDetayFiles)
            }

            {

              odemeDetay && odemeDetay.map((item, index) => {
                //console.log("masraf dep...", Number(item[columns.odemeDetay_masraf_departmani]));
                return <View key={item.id}>

                  <LabelNormal mb={10} cb={colors_.color_theme} fontsize={14} label1={(index + 1) + ". Ödeme"} onClick={() => { alert('details') }}></LabelNormal>
                  <LabelNormalTwo wd={25} label1={"Ödeme Türü"} label2={item[columns.odemeDetay_odeme_turu]} colors__={colors_.color_theme}></LabelNormalTwo>
                  <LabelNormalTwo wd={25} label1={"Masraf Departmanı"} label2={getFieldName(departmanlar, Number(item[columns.odemeDetay_masraf_departmani]), columns.departman_adi)} colors__={colors_.color_theme}></LabelNormalTwo>
                  <LabelNormalTwo wd={25} label1={"Masraf Merkezi"} label2={getFieldName(masraflar, item[columns.odemeDetay_masraf_merkezi], columns.masraf_adi)} colors__={colors_.color_theme}></LabelNormalTwo>
                  <LabelNormalTwo wd={25} label1={"Ödeme Yapılacak Şahıs/Firma"} label2={item[columns.odemeDetay_alici_unvan]} colors__={colors_.color_theme}></LabelNormalTwo>
                  <LabelNormalTwo wd={25} label1={"Banka"} label2={item[columns.odemeDetay_banka_adi]} colors__={colors_.color_theme}></LabelNormalTwo>
                  <LabelNormalTwo wd={25} label1={"IBAN"} label2={item[columns.odemeDetay_alici_iban]} colors__={colors_.color_theme}></LabelNormalTwo>
                  <LabelNormalTwo wd={25} label1={"Ödeme Açıklaması"} label2={item[columns.odemeDetay_aciklama]} colors__={colors_.color_theme}></LabelNormalTwo>
                  <LabelNormalTwo wd={25} label1={"Ödeme Tutarı"} label2={item[columns.odemeDetay_tutar]} colors__={colors_.color_theme}></LabelNormalTwo>

                </View>
              })
            }

            {line()}

          </ScrollView>

        </View>

      </View>

      <Modal
        transparent={true}
        animationType="slide"
        visible={detailsApply}
        onRequestClose={() => { }}>
        <View style={{ ...style_.viewContainer, height: Platform.OS === 'ios' ? Dimensions.get('window').height - 80 : '100%', top: Platform.OS === 'ios' ? 50 : 0 }}>

          <LActionBarDetails fw='bold' navigation={() => {
            setdetailsApply(false)
          }} label={drawerLabel.Onayla} />

          <View style={{ backgroundColor: colors_.color_white, alignContent: 'center', alignItems: 'center', padding: 10, width: '100%', height: '100%' }}>

            {getOnay("Şantiye", "santiye-muhasebe", user_rol(usersR), Number(odemeOnay[columns.santiye_onay]), odemeOnay[columns.santiye_onay_kadi], odemeOnay[columns.santiye_onay_tarih], 0)}

            {getOnay("Teknik Ofis", "teknik-ofis", user_rol(usersR), Number(odemeOnay[columns.teknikofis_onay]), odemeOnay[columns.teknikofis_onay_kadi], odemeOnay[columns.teknikofis_onay_tarih], 0)}

            {getOnay("Satın Alma", "satin-alma", user_rol(usersR), Number(odemeOnay[columns.satinalma_onay]), odemeOnay[columns.satinalma_onay_kadi], odemeOnay[columns.satinalma_onay_tarih], 0)}

            {getOnay("Mali Kontrol", "mali-kontrol", user_rol(usersR), Number(odemeOnay[columns.malikontrol_onay]), odemeOnay[columns.malikontrol_onay_kadi], odemeOnay[columns.malikontrol_onay_tarih], 0)}

            {getOnay("Yönetim 1", "yonetici1", user_rol(usersR), Number(odemeOnay[columns.yonetim1_onay]), odemeOnay[columns.yonetim1_onay_kadi], odemeOnay[columns.yonetim1_onay_tarih], 1)}

            {getOnay("Yönetim 2", "yonetici2", user_rol(usersR), Number(odemeOnay[columns.yonetim2_onay]), odemeOnay[columns.yonetim2_onay_kadi], odemeOnay[columns.yonetim2_onay_tarih], 2)}

            {getOnay("Yönetim 3", "yonetici3", user_rol(usersR), Number(odemeOnay[columns.yonetim3_onay]), odemeOnay[columns.yonetim3_onay_kadi], odemeOnay[columns.yonetim3_onay_tarih], 3)}

            {getOnay("Finans", "finans", user_rol(usersR), Number(odemeOnay[columns.finans_onay]), odemeOnay[columns.finans_onay_kadi], odemeOnay[columns.finans_onay_tarih], 0)}

            {/* </View> */}
          </View>
        </View>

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
          <View style={{ ...style_.modalBackground }}>
            <View style={{ ...style_.activityIndicatorWrapper }}>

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

    </Modal >

    <ModalUpdDel
      add={userBtnDel()}
      updatebtn={false}
      loading={modalyesnoupdatedel}
      btnUpdate={() => {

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
        getOperation(odemeType.odemeBekleyen)
      }, 100);
    }}></ModalAlert>

  </View >

}

const style_ = StyleSheet.create({
  viewParent: {
    width: '100%', height: '100%', justifyContent: 'flex-start', alignItems: 'center', padding: 10
  },
  viewContainer: {
    width: '100%', height: '100%', justifyContent: 'flex-start', alignItems: 'center'
  },
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)'
  },
  activityIndicatorWrapper: {
    width: '90%',
    height: 250,
    backgroundColor: colors_.color_white,
    paddingTop: 5,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  }
})
export default App;
