import { columns } from '../config/ApiTablesCol';
import "intl";
import "intl/locale-data/jsonp/tr";
import { useCallback } from 'react';

const dataPaymentMounth = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"]

const defauldLang = {
    defauld: "defauld",
    tr: "tr_",
    eng: "en_",
    de: "de_",
}

function validate(text) {
    let reg = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/
    return reg.test(text)
}

function strParser(params, len) { return params.length > len ? (params.substring(0, len) + "...") : params }


function searchState(text, targetColName, getState) {
    let data_
    if (text) {
        const newData = getState.filter(function (item) {

            let itemDataColA = item[targetColName] ? item[targetColName].toUpperCase() : ''.toUpperCase();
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

const user_id = (state) => { return state[0][columns.record][columns.user_id] }

const user_rol = (state) => { return state[0][columns.record][columns.user_rol] }

const user_name = (state) => { return state[0][columns.record][columns.user_name] }

const user_token = (state) => { return state[0][columns.user_token] }

const roles = {
    rol_Admin_: "admin",
    rol_I_: "izleyici",
    rol_S_Sefi_: "santiye-sefi",
    rol_S_Mhsb_: "santiye-muhasebe",
    rol_T_Ofis_: "teknik-ofis",
    rol_Satin_Alma_: "satin-alma",
    rol_Mali_Kontrol_: "mali-kontrol",
    rol_Yntm_1_: "yonetici1",
    rol_Yntm_2_: "yonetici2",
    rol_Yntm_3_: "yonetici3",
    rol_Finans_: "finans"
}

const rolesTag = { 
    rol_admin_: "Admin",
    rol_I_: "Gözetleme Modu",
    rol_S_Sefi_: "Şantiye Şefi",
    rol_S_Mhsb_: "Şantiye Muhasebe",
    rol_T_Ofis_: "Teknik Ofis",
    rol_Satin_Alma_: "Satın Alma",
    rol_Mali_Kontrol_: "Mali Kontrol",
    rol_Yntm_1_: "Yönetim 1",
    rol_Yntm_2_: "Yönetim 2",
    rol_Yntm_3_: "Yönetim 3",
    rol_Finans_: "Finans"
}

const formModelOdeme = {
    id: 0,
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
}

const odemeType = [
    "havale-eft",
    "cek",
    "maas",
    "sahsi",
    "diger",
]

const formatNumber = (numbers) => {
    let _newnumber = numbers.replace(/\./g, "").replace(/\,/g, "")
    let _news = _newnumber.split('').reverse().join('')
    console.log("newnumber : ", Number(_news));

    // return Intl.NumberFormat({
    //     minimumFractionDigits: 2,
    //     maximumFractionDigits: 2
    //   }).format(Number(_newnumber));
};


const userBtnAdd = useCallback((usersR) => {
    if (user_rol(usersR) === roles.rol_S_Sefi_ || user_rol(usersR) === roles.rol_S_Mhsb_|| user_rol(usersR) === roles.rol_Mali_Kontrol_ || user_rol(usersR) === roles.rol_Admin_) {
        return true
    } else {
        return false
    }
}, [])

const btnActionAdd = useCallback((usersR) => {
    if (user_rol(usersR) === roles.rol_I_) {
        return false
    } else {
        return true
    }
}, [])

function searchStateMulti(text, targetColNameA, targetColNameB, getState) {
    let data_
    if (text) {

        const newData = getState.filter(function (item) {

            let itemDataColA = item[targetColNameA] ? item[targetColNameA].toUpperCase() : ''.toUpperCase();
            let textDataColA = text.toUpperCase();

            let itemDataColB = item[targetColNameB] ? item[targetColNameB].toUpperCase() : ''.toUpperCase();
            let textDataColB = text.toUpperCase();

            if (itemDataColA.indexOf(textDataColA) > -1) { return itemDataColA.indexOf(textDataColA) > -1; }

            if (itemDataColB.indexOf(textDataColB) > -1) { return itemDataColB.indexOf(textDataColB) > -1; }

        })
        data_ = newData
    } else {
        data_ = getState
    }
    return { data_ }
}

export {
    roles,
    rolesTag,
    btnActionAdd,
    userBtnAdd,
    odemeType,
    formModelOdeme,
    dataPaymentMounth,
    validate,
    defauldLang,
    strParser,
    searchState,
    searchStateMulti,
    user_id,
    user_rol,
    user_name,
    user_token,
    formatNumber
}

