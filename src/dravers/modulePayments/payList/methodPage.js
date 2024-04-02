
import "intl";
import "intl/locale-data/jsonp/tr";
import { columns } from "../../../config/ApiTablesCol";
import { colors_ } from "../../../staticData/ColorStyle";
import { roles,  user_rol } from "../../../staticData/StaticVariableMethod";
import { linkPrefix } from "../../../config/ApiUrl";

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

function getLink(user_id, params) { return linkPrefix + "odemeler/" + user_id + params }

function topClickGetLink(params) {
    switch (params) {
        case 0:
           return odemeType.onayBekleyen
        case 1:
           return odemeType.odemeBekleyen
        case 2:
           return odemeType.odemeOk
        case 3:
           return odemeType.odemeRed
        case 4:
           return odemeType.odemeTamam
    }
}

const dateFormat = "YYYY-MM-DD"

const odemeType = {
    odemeBekleyen: "/bekleyen",
    odemeOk: "/onayladiklarim",
    odemeRed: "/reddedilenler",
    odemeTamam: "/tamamlananlar",
    onayBekleyen: "/onay-bekleyen",
    all: "/all"
}

function toplamlarigetir(item) {
    let toplam = 0

    item[columns.odeme_part].map((item) => {
        toplam = toplam + Number(item[columns.odeme_part_tutar])
    })
    return toplam
}

function setmoney(params) {
    const options = { maximumFractionDigits: 2 }
    const formattedNumber = Intl.NumberFormat("en-TR", options).format(params);
    return formattedNumber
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

const opacityMethod = (rol_, rol_user) => (rol_.includes(rol_user) || rol_user.includes(roles.rol_Admin_)) ? true : false

function userBtnDel(usersR) {
    if (user_rol(usersR) === roles.rol_S_Sefi_ || user_rol(usersR) === roles.rol_S_Mhsb_ || user_rol(usersR) === roles.rol_Admin_) {
        return true
    } else {
        return false
    }
}

export {
    odemeType,
    userBtnDel,
    opacityMethod,
    searchState,
    setmoney,
    toplamlarigetir,
    dateFormat,
    topClickGetLink,
    getLink,
    firmalarigetir,
    onayListColor
}

