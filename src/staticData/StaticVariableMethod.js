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

const rol_admin_ = "admin"

const rol_I_ = "izleyici"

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
    if (user_rol(usersR) === "santiye-sefi" || user_rol(usersR) === "santiye-muhasebe" || user_rol(usersR) === "mali-kontrol" || user_rol(usersR) === rol_admin_) {
        return true
    } else {
        return false
    }
}, [])

const btnActionAdd = useCallback((usersR) => {
    if (user_rol(usersR) === rol_I_) {
        return false
    } else {
        return true
    }
}, [])

export {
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
    rol_admin_,
    rol_I_,
    formatNumber
}

