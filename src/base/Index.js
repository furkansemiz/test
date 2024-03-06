

import React, { useCallback, useEffect, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { CardStyleInterpolators, createStackNavigator } from '@react-navigation/stack';
import { ActionsReducer_ } from '../store/actionState/ActionsReducer';
import Dravers from "../dravers/Index";
import { colors_ } from '../staticData/ColorStyle';
import { getObjectToArray2, getToken } from '../config/ApiHelper';
import Login from "../dravers/Login";
import PushNotification from "react-native-push-notification";

import DocumentPicker, {
    DirectoryPickerResponse,
    DocumentPickerResponse,
    isCancel,
    isInProgress,
    types,
} from 'react-native-document-picker'

import { drawerName } from '../staticData/tablesModel';
import { launchCamera } from 'react-native-image-picker';

import { View, Image, AppState, Modal, StyleSheet, Button, Text, FlatList, ScrollView, Dimensions, Platform, TouchableOpacity } from 'react-native';
import LActionBarDetails from "../components/LActionBarDetails";

import Prp from "../components/Prp";
import { lang_ } from '../staticData/tr';
import { imageattach, imagedel } from '../staticData/ImagePath';
import LabelNormal from "../components/LabelNormal";
import BtnOne from "../components/BtnOne";
import ModalAlert from "../components/ModalAlert";
import DropdownP from "../components/DropdownP";
import InputBoxNormal from "../components/InputBoxNormal";
import LabelDetails from "../components/LabelDetails";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import CheckBox from '@react-native-community/checkbox';

import { formModelOdeme, formatNumber, odemeType, user_id, user_name, user_rol } from '../staticData/StaticVariableMethod';
import { PERMISSIONS, RESULTS, requestMultiple, request } from 'react-native-permissions';
import { line } from '../components/Line';
import { compBorder, compOpacity, lblSize } from '../staticData/SizeStyle';
import { columns } from '../config/ApiTablesCol';
import moment from 'moment';
import { getFieldId, getFieldName, getObjectToArray, getmasrafMerDepAll, setOdeme } from '../config/ApiHelper';
import { linkPrefix, urls } from '../config/ApiUrl';
import {
    formatCurrency,
    getSupportedCurrencies,
} from "react-native-format-currency";

const Stack = createStackNavigator()

function App({ navigation }) {

    const { usersR } = useSelector(state => state.usersR);
    const { pageOdemeR } = useSelector(state => state.pageOdemeR);
    const { usersToken } = useSelector(state => state.usersToken);
    const [loadingSplash, setLoadingSplash] = useState(false)
    const [loginLoading, setLoginLoading] = useState(false)
    const [price, setprice] = useState([])
    const [valueFormattedWithSymbol, valueFormattedWithoutSymbol, symbol] =
        formatCurrency({ amount: Number(price), code: "ARS" });

    const [_token, setToken] = useState(null)
    const [_tokenFirebase, setTokenFirebase] = useState(null)
    const dispatch = useDispatch()

    function splashCreate() {
        setLoadingSplash(true)
        setToken(null)
        getToken_()
    }

    async function getToken_() {
        const result = await getToken()
        setToken(result)

        PushNotification.configure({

            onRegister: function (token) {
                console.log("TOKEN: onRegister __", token);
                setTokenFirebase(token.token)
            },

            onNotification: function (notification) {
                PushNotification.localNotification({
                    channelId: "fcm_fallback_notification_channel",
                    title: notification.title,
                    message: notification.message,
                });
            },

            permissions: {
                alert: true,
                badge: true,
                sound: true,
            },

            popInitialNotification: true,

            requestPermissions: true,
        })

        dispatch(ActionsReducer_.set_token(result))
        setTimeout(() => {
            setLoadingSplash(false)
        }, 2000)
    }


    useEffect(() => {

        splashCreate()

        usersR.length === 0 && setLoginLoading(true)

        const handleAppStateChange = (nextAppState) => {
            if (nextAppState === 'active') {
                splashCreate()
            } else {
                console.log("background clear : ");
                // dispatch(ActionsReducer_.set_odeme_clear())
            }
        };

        return () => { AppState.removeEventListener('change', handleAppStateChange); };
    }, [navigation])

    useEffect(() => {
        usersR.length === 0 && setLoginLoading(true)
    }, [usersR])

    useEffect(() => {
        if (pageOdemeR.length > 0) {
            setLoading(true)
            formDel()
            getmasrafMerDepAll_()
        }
    }, [pageOdemeR])


    const [loading_, setLoading] = useState(false)
    const [modalalert, setmodalalert] = useState(false)
    const [modalalertfinish, setmodalalertfinish] = useState(false)
    const [modalAddData, setmodalAddData] = useState(false)
    const [check_, setCheck_] = useState(false)
    const [modalalertmsg, setmodalalertmsg] = useState("")
    const [files, setfiles] = useState([])
    const [filesName, setfilesName] = useState([])

    const [dinamikdata, setdinamikdata] = useState([formModelOdeme])
    const [dinamikMasrafDep, setdinamikMasrafDep] = useState(0)
    const [projeId, setProjeId] = useState(0)
    const [projeKodu, setProjeKodu] = useState("")
    const [santiyeSef, setSantiyeSef] = useState("")

    const [masrafDep, setMasrafDep] = useState([])
    const [masrafMer, setMasrafMer] = useState([])
    const [masrafMerTemp, setMasrafMerTemp] = useState([])
    const [projeler, setProjeler] = useState([])

    const [itemId, setItemId] = useState(0)

    const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

    const hideDatePicker = () => {
        setDatePickerVisibility(false);
    };

    const handleConfirm = (date) => {
        dinamikdataregister(itemId, moment(date).format("DD-MM-YYYY"), "cek_vade")
        hideDatePicker();
    };

    async function getmasrafMerDepAll_() {

        const urlsProject = user_rol(usersR) === "admin" ? linkPrefix + urls.santiye_getir_all : linkPrefix + urls.kullanicinin_projelerini_getir + user_id(usersR)

        const resp = await getmasrafMerDepAll(urlsProject)
        setMasrafMer(resp[0])
        setMasrafDep(resp[1])
        setProjeler(resp[2])
        setLoading(false)
    }

    function formDel(sef = "") {
        setdinamikdata([formModelOdeme])
        setdinamikdata((prevState) => {
            const newdata = prevState.filter((item) => {
                item.aciklama = "",
                    item.alici_iban = "",
                    item.alici_unvan = "",
                    item.banka_adi = "",
                    item.cek_no = "",
                    item.cek_vade = "",
                    item.id = 0,
                    item.tutar = "",
                    item.odeme_turu = "",
                    item.masraf_departmani = "",
                    item.masraf_merkezi = ""
                return item
            })
            return newdata
        })

        setSantiyeSef(() => { return sef })
        setmodalAddData(false)
    }

    function formUpdate() {

        const data = dinamikdata

        data.push(
            {
                id: (dinamikdata.length),
                odeme_turu: "",
                masraf_departmani: "",
                masraf_merkezi: "",
                alici_unvan: "",
                alici_iban: "",
                banka_adi: "",
                aciklama: "",
                tutar: "",
                cek_vade: "",
                cek_no: ""
            })

        data.map((itemOrj) => {
            setdinamikdata((prevState) => {
                const newdata = prevState.filter(() => {
                    return itemOrj
                })
                return newdata
            })
        })
    }

    function dinamikdataregister(index, params, target) {
        setdinamikdata((prevState) => prevState.filter((item) => {
            if (index === item.id) {
                item[target] = params
            }
            return item
        }))
    }

    async function sendForm() {

        setmodalAddData(false)
        setLoading(true)

        try {
            await setOdeme(
                usersToken,
                usersR[0][columns.user_token],
                projeId,
                user_id(usersR),
                santiyeSef,
                "",
                dinamikdata,
                check_ ? 1 : 0,
                urls.odeme_ekle
            )

            setLoading(false)
            setmodalAddData(false)
            setmodalalertfinish(true)

        } catch (error) {
            setLoading(false)
        }

    }

    function formControl(params) {
        if (santiyeSef === "") {
            setmodalalertmsg("Şef Adı Boş Olamaz.")
            setmodalalert(true)
            return
        }

        const size = dinamikdata.length - 1

        if (dinamikdata[size]['odeme_turu'] === "" ||
            dinamikdata[size]['masraf_departmani'] === "" ||
            dinamikdata[size]['masraf_merkezi'] === "" ||
            dinamikdata[size]['alici_unvan'] === "" ||
            dinamikdata[size]['banka_adi'] === "" ||
            dinamikdata[size]['alici_iban'] === "" ||
            dinamikdata[size]['tutar'] === "") {
            setmodalalertmsg(dinamikdata.length + ". Formda Seçilmemiş yada boş alanlar var.")
            setmodalalert(true)
            return
        }
        if (params === 0) {
            formUpdate()
        } else {
            sendForm()
        }

    }

    function checkreturn() {
        return <>
            <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'flex-start', marginBottom: 10, alignItems: 'center' }}>
                <CheckBox
                    disabled={false}
                    value={check_}
                    text
                    onValueChange={(newValue) => setCheck_(newValue)}
                />
                {<Text style={{ left: Platform.OS === 'ios' ? 15 : 5, fontSize: 12 }}>{"Acil Ödeme Talebi"}</Text>}
            </View >
        </>
    }

    async function permission() {

        const statuses = await requestMultiple([PERMISSIONS.ANDROID.CAMERA])

        if (statuses[PERMISSIONS.ANDROID.CAMERA] === RESULTS.GRANTED) {

            const image = await launchCamera({})

            if (!image.didCancel) {
                // console.log("image : ", image.assets[0].uri);
                console.log("image : ", image.assets[0].fileName);
                const data = filesName
                data.push("Dosya" + (data.length + 1))
                setfilesName(data)

                const data2 = files
                data2.push(image.assets[0].fileName)
                setfiles(data2)

            } else {
                console.log("kameradan resim çekme işlemi iptal edildi...");
            }

        } else {
            alert('Kamera izni vermelisiniz...')
            console.log("kamera deniet...");
        }

    }

    const handleDocumentSelection = useCallback(async () => {
        try {

            DocumentPicker.pick({
                presentationStyle: 'fullScreen',
                type: [types.allFiles],
                allowMultiSelection: true,
                copyTo: 'documentDirectory',
                copyToCacheDirectory: false
            }).then((response) => {
                const data = files
                console.log("response : ", response);
                response.map((item) => {
                    let varmi = false
                    files.map((item_) => {
                        if (item_ === item.name) {
                            varmi = true
                        }
                    })

                    !varmi && data.push(item.name)
                })

                setfiles(data)

                console.log("data : ", data);
                dispatch(ActionsReducer_.set_odeme([{ status: true }]))
            })

        } catch (err) {
            console.warn(err);
        }
    }, []);

    useEffect(() => {
        const newdata = getObjectToArray2(masrafMer, columns.masraf_adi, dinamikMasrafDep)
        setMasrafMerTemp(() => {
            return newdata
        })
    }, [dinamikMasrafDep])

    return <>
        <View style={{ width: '100%', height: '100%' }}>

            {
                !loadingSplash && _token && usersR.length > 0 && pageOdemeR.length === 0 && < Stack.Navigator screenOptions={{ headerShown: false, cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS }}>
                    <Stack.Screen name="Dravers" options={{ headerStyle: {} }} component={Dravers} />
                </Stack.Navigator>
            }

            {pageOdemeR.length === 0 && <Modal
                transparent={true}
                animationType="fade"
                visible={loadingSplash}
                onRequestClose={() => { }}>
                <View style={{ backgroundColor: colors_.color_white, justifyContent: 'center', alignContent: 'center', alignItems: 'center', width: '100%', height: '100%' }}>
                    <Image style={{ backgroundColor: colors_.color_transparent, resizeMode: 'stretch' }} source={require('../images/logo.png')} />
                </View>
            </Modal>}

            {!loadingSplash && _token && usersR.length === 0 && pageOdemeR.length === 0 && _tokenFirebase && <Login loading={loginLoading} token={_token} tokenFirebase={_tokenFirebase} />}

            {!loadingSplash && _token && usersR.length > 0 && pageOdemeR.length > 0 && <View style={{ ...style_.viewContainer }}>

                <LActionBarDetails fw='bold' navigation={() => { dispatch(ActionsReducer_.set_odeme_clear()) }} label={"Ödeme Ekle"} />

                <View style={{ ...style_.viewParent }}>

                    <ScrollView nestedScrollEnabled={true} scrollIndicatorInsets={{ right: 1 }} style={{ width: '100%', marginBottom: 50 }}>

                        <View style={{ ...style_.viewContainer, top: Platform.OS === 'ios' ? 50 : 0 }}>

                            <LabelNormal label1={"Genel Bilgiler"} fw='normal' fontsize={lblSize.labelSizeSmX} op={compOpacity.opac} mb={compBorder.mrgBottomComplete}></LabelNormal>

                            <LabelNormal label1={"Dosya Yükle"} fontsize={lblSize.labelSizeSmX} op={compOpacity.opac}></LabelNormal>

                            <View style={{ marginBottom: 20, top: 10, width: '100%', alignItems: 'center', justifyContent: 'space-between', flexDirection: 'row', paddingLeft: 15, paddingRight: 10, height: 40, borderWidth: 1, borderRadius: 5, borderColor: colors_.color_silver_bold, opacity: 1 }}>

                                <TouchableOpacity style={{ borderColor: colors_.color_silver_bold, opacity: 1, borderRightWidth: 1, borderRightColor: 'black', height: '100%', width: Dimensions.get('window').width - 90, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start' }}
                                    onPress={() => {
                                        console.log("file istem : ", files);
                                        // handleDocumentSelection()
                                        // permission()
                                        alert('Dosya yükleme modülü henüz hazır değil!')
                                    }}>
                                    <Text >{files.length} Dosya Seçildi</Text>
                                </TouchableOpacity>

                                <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', width: 50 }}
                                    onPress={() => {
                                        setfiles((item) => {
                                            console.log("item : ", item);
                                            return []
                                        }
                                        )
                                    }}>
                                    {imagedel({ width: 30, height: 30 })}
                                </TouchableOpacity>

                            </View>


                            <LabelNormal label1={"Evrak Türü"} fontsize={lblSize.labelSizeSmX} op={compOpacity.opac}></LabelNormal>

                            <InputBoxNormal ds={true} label={"Ödeme Talep Formu"} inputOct={(val) => { }} inputvalue={""}></InputBoxNormal>

                            <LabelNormal label1={"Proje Adı"} fontsize={lblSize.labelSizeSmX} op={compOpacity.opac} mb={5}></LabelNormal>

                            <DropdownP dataDefauld={"Proje Adı Seçiniz"} mb={compBorder.mrgBottomComplete} data={getObjectToArray(projeler, columns.santiye_ad)} onChange={(index, val) => {
                                const prId = getFieldId(projeler, val, columns.santiye_ad)
                                setProjeId(prId)
                                setProjeKodu(getFieldName(projeler, prId, columns.proje_kodu))
                            }} />

                            <LabelNormal label1={"Proje Kodu"} fontsize={lblSize.labelSizeSmX} op={compOpacity.opac} ></LabelNormal>

                            <InputBoxNormal ds={true} label={projeKodu === "" ? "Proje Kodu" : projeKodu} inputOct={(val) => { }} inputvalue={""}></InputBoxNormal>

                            <LabelNormal label1={"Talep Tarihi"} fontsize={lblSize.labelSizeSmX} op={compOpacity.opac}></LabelNormal>

                            <InputBoxNormal ds={true} label={moment(new Date()).format("DD-MM-YYYY")} inputOct={(val) => { }} inputvalue={""}></InputBoxNormal>

                            <InputBoxNormal ds={true} label={user_name(usersR)} inputOct={(val) => { }} inputvalue={""}></InputBoxNormal>

                            <InputBoxNormal label={"Şantiye Şefi"} inputOct={(val) => { setSantiyeSef(val) }} inputvalue={santiyeSef}></InputBoxNormal>

                            <LabelNormal label1={"Talep Oluşturan"} fontsize={lblSize.labelSizeSmX} op={compOpacity.opac}></LabelNormal>

                            {checkreturn()}

                            <View style={{ width: '100%', marginBottom: 10, justifyContent: 'center', alignItems: 'center' }}>
                                <BtnOne h={40} label={"Ödeme İşlemine Devam Et"} onClick={() => {
                                    setmodalAddData(true)
                                }}></BtnOne>
                            </View>

                        </View>
                    </ScrollView>


                </View>

                {loading_ && < Prp txt={lang_.loading} />}

                <Modal
                    transparent={true}
                    animationType="slide"
                    visible={modalAddData}
                    onRequestClose={() => { }}>

                    <View style={{ ...style_.viewContainer }}>
                        <View style={{ ...style_.viewContainer, height: Platform.OS === 'ios' ? Dimensions.get('window').height - 80 : '100%', top: Platform.OS === 'ios' ? 50 : 0 }}>

                            <LActionBarDetails delClick={() => { }} fw='bold' navigation={() => { setmodalAddData(false) }} label={"Ödemeyi Tamamla"} />

                            <View style={{ backgroundColor: colors_.color_white, alignContent: 'center', alignItems: 'center', padding: 10, width: '100%', height: '100%' }}>

                                {
                                    dinamikdata.length > 0 && <FlatList
                                        data={dinamikdata}
                                        style={{ width: '100%', marginBottom: 60 }}
                                        renderItem={({ item }) => {
                                            return <View key={item.id}>

                                                <LabelDetails color_={colors_.color_theme} label1={"Ödeme " + (item.id + 1)} img={imagedel()} mb={10} onClick={() => {

                                                    if (dinamikdata.length === 1) {
                                                        formDel(santiyeSef)
                                                        return
                                                    }

                                                    setdinamikdata((prevState) => {
                                                        const newData = prevState.filter((items) => {
                                                            if (item.id !== dinamikdata.length - 1) {
                                                                return item
                                                            }
                                                        })
                                                        return newData
                                                    })

                                                }}></LabelDetails>

                                                <LabelNormal label1={"Ödeme Türü"} fontsize={lblSize.labelSizeSmX} op={compOpacity.opac} ></LabelNormal>

                                                <DropdownP dataDefauld={"Ödeme Türü Seçiniz"} mb={compBorder.mrgBottomComplete} data={odemeType} onChange={(index, val) => {
                                                    dinamikdataregister(item.id, val, "odeme_turu")
                                                    if (val !== "cek") {
                                                        dinamikdataregister(item.id, "", "cek_vade")
                                                        dinamikdataregister(item.id, "", "cek_no")
                                                    }
                                                }}></DropdownP>

                                                <LabelNormal label1={"Masraf Departmanı"} fontsize={lblSize.labelSizeSmX} op={compOpacity.opac} ></LabelNormal>

                                                <DropdownP dataDefauld={"Masraf Departmanı Seçiniz"} mb={compBorder.mrgBottomComplete} data={getObjectToArray(masrafDep, columns.departman_adi)} onChange={(index, val) => {
                                                    const depId = getFieldId(masrafDep, val, columns.departman_adi)
                                                    setdinamikMasrafDep(depId)
                                                    dinamikdataregister(item.id, depId, "masraf_departmani")
                                                }} />

                                                <LabelNormal label1={"Masraf Merkezi"} fontsize={lblSize.labelSizeSmX} op={compOpacity.opac} ></LabelNormal>

                                                <DropdownP dataDefauld={"Masraf Merkezi Seçiniz"} mb={compBorder.mrgBottomComplete} data={masrafMerTemp} onChange={(index, val) => {
                                                    const masId = getFieldId(masrafMer, val, columns.masraf_adi)
                                                    // dinamikdataregister(item.id, getFieldId(masrafMer, masId, columns.id), "masraf_merkezi")
                                                    dinamikdataregister(item.id, masId, "masraf_merkezi")
                                                }} />

                                                <InputBoxNormal label={"Ödeme Yapılacak Şahıs Firma"} inputOct={(val) => { dinamikdataregister(item.id, val, "alici_unvan") }} inputvalue={dinamikdata[item.id]['alici_unvan']}></InputBoxNormal>

                                                <InputBoxNormal label={"Banka Adı"} inputOct={(val) => { dinamikdataregister(item.id, val, "banka_adi") }} inputvalue={dinamikdata[item.id]['banka_adi']}></InputBoxNormal>

                                                <InputBoxNormal label={"IBAN"} inputOct={(val) => { dinamikdataregister(item.id, val, "alici_iban") }} inputvalue={dinamikdata[item.id]['alici_iban']}></InputBoxNormal>

                                                <InputBoxNormal label={"Ödeme Tutarı"} inputOct={(val) => {

                                                    // console.log("val original :", val);
                                                    // const digits = []

                                                    // console.log("val leng : ", val.length);
                                                    // let say = 0
                                                    // for (let i = val.length; i >= 0; i--) {

                                                    //     let digit = val.charAt(i)
                                                    //     say++
                                                    //     if (say === 4 && i > 0) {
                                                    //         digit = "." + digit
                                                    //         say = 0
                                                    //     }

                                                    //     console.log("charat : ", val.charAt(i));
                                                    //     digit.length > 0 && val.charAt(i) > 0 && digits.push(digit)
                                                    //     console.log("digits : ", digits);
                                                    // }

                                                    // setprice(val)
                                                    dinamikdataregister(item.id, val, "tutar")

                                                }} inputvalue={dinamikdata[item.id]['tutar']}>
                                                </InputBoxNormal>
                                                {/* <Text>{valueFormattedWithSymbol}</Text> */}

                                                {dinamikdata[item.id]['odeme_turu'] === "cek" && <>

                                                    <LabelNormal label1={"Çek Tarihi Seçiniz"} fontsize={lblSize.labelSizeSmX} op={compOpacity.opac} ></LabelNormal>

                                                    <TouchableOpacity style={{ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', paddingLeft: 14, width: '100%', height: 40, borderRadius: 5, borderColor: colors_.color_silver_bold, marginBottom: 15, top: 5, borderWidth: 1 }}
                                                        onPress={() => {
                                                            setItemId(item.id)
                                                            setDatePickerVisibility(true)
                                                        }}>
                                                        <Text>
                                                            {
                                                                dinamikdata && dinamikdata[item.id]['cek_vade'] === "" ? moment(new Date()).format("DD-MM-YYYY") : dinamikdata[item.id]['cek_vade']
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
                                                {dinamikdata[item.id]['odeme_turu'] === "cek" && <InputBoxNormal label={"Çek Numarası"} inputOct={(val) => { dinamikdataregister(item.id, val, "cek_no") }} inputvalue={dinamikdata[item.id]['cek_no']}></InputBoxNormal>}

                                                <InputBoxNormal mt={true} label={"Açıklama"} inputOct={(val) => { dinamikdataregister(item.id, val, "aciklama") }} inputvalue={dinamikdata[item.id]['aciklama']}></InputBoxNormal>

                                                {line()}

                                            </View>

                                        }}
                                        keyExtractor={item => item.id}
                                        ListHeaderComponent={() => <></>}
                                        ListFooterComponent={() => <>
                                            <View style={{ flexDirection: 'row', width: '100%', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <View style={{ width: '45%', justifyContent: 'center', alignItems: 'center' }}>

                                                    <BtnOne bgColor={colors_.color_green} h={40} label={"Yeni Form Ekle +"} onClick={() => { formControl(0) }}></BtnOne>

                                                </View>
                                                <View style={{ width: '45%', justifyContent: 'center', alignItems: 'center' }}>
                                                    <BtnOne h={40} label={"Ödemeyi Tamamla"} onClick={() => { formControl(1) }}></BtnOne>
                                                </View>
                                            </View>
                                        </>}
                                    />
                                }
                            </View>

                        </View>
                    </View>

                    <ModalAlert loading={modalalert} label1={modalalertmsg} btnOk={() => { setmodalalert(false) }}></ModalAlert>

                </Modal >

                <ModalAlert loading={modalalertfinish} label1={"Ödeme İsteği Başarılı Bir Şekilde Alındı."} btnOk={() => {
                    setmodalalertfinish(false)
                    setTimeout(() => {
                        dispatch(ActionsReducer_.set_odeme_clear())
                    }, 200);
                }}></ModalAlert>

            </View >

            }

        </View >


    </>
}

const style_ = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'white',
    },
    box: {
        width: 60,
        height: 60,
        marginVertical: 20,
    },
    viewParent: {
        width: '100%', height: '100%', justifyContent: 'flex-start', alignItems: 'center', padding: 10
    },
    viewContainer: {
        width: '100%', height: '100%', justifyContent: 'flex-start', alignItems: 'center'
    }
})

export default App

