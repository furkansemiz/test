import { columns } from "./ApiTablesCol";
import { urls } from "./ApiUrl";
import CommonAPI from "./CommonApi";

async function getToken() { return await CommonAPI.get(urls._token) }

async function getMasrafAll() { return await Promise.all([CommonAPI.get(urls.masraf_merkezleri), CommonAPI.get(urls.departman_getir_all)]) }

async function getDepartmanlarAll() { return await CommonAPI.get(urls.departman_getir_all) }

async function getFirmalarAll() { return await CommonAPI.get(urls.firma_getir_all) }

async function getKullaniciAll() { return await Promise.all([CommonAPI.get(urls.kullanici_all), CommonAPI.get(urls.kullanici_rolleri)]) }

async function getSantiyeAll() { return await Promise.all([CommonAPI.get(urls.firma_getir_all), CommonAPI.get(urls.sehirler), CommonAPI.get(urls.santiye_getir_all)]) }

async function getUserAndProject() { return await Promise.all([CommonAPI.get(urls.santiye_getir_all), CommonAPI.get(urls.kullanici_all), CommonAPI.get(urls.kullanici_proje_all)]) }

async function getmasrafMerDepAll(user_proje_link) { return await Promise.all([CommonAPI.get(urls.masraf_merkezleri), CommonAPI.get(urls.departman_getir_all), CommonAPI.get(user_proje_link)]) }

async function getIslemler(operationUrl) { return await Promise.all([CommonAPI.get(operationUrl), CommonAPI.get(urls.masraf_merkezleri), CommonAPI.get(urls.departman_getir_all), CommonAPI.get(urls.kullanici_all)]) }

async function setLogin(_token, firebaseToken, email, password, urls) {
    let formData = new FormData()
    formData.append(columns._token, _token)
    formData.append(columns.device_token, firebaseToken)
    formData.append(columns.login_email, email)
    formData.append(columns.login_password, password)
    // console.log(formData);
    return (await CommonAPI.post(urls, formData)).data
}

async function setTutarRevize_(_token, odemePartId, lira, kurus, urls) {
    let formData = new FormData()
    formData.append(columns._token, _token)
    formData.append(columns.odemePartId, odemePartId)
    formData.append(columns.lira, lira)
    formData.append(columns.kurus, kurus)
     console.log(formData);
    return (await CommonAPI.post(urls, formData)).data
}

async function setToken() {
    let formData = new FormData()
    formData.append("type", "token")
    return (await CommonAPI.post("https://www.texnoelit.com/person_view/service/web_/server-token.php", formData)).data
}

async function setRegister(_token, username, email, password, urls) {
    let formData = new FormData()
    formData.append(columns._token, _token)
    formData.append(columns.kullanici_name, username)
    formData.append(columns.kullanici_email, email)
    formData.append(columns.kullanici_pass, password)
    return (await CommonAPI.post(urls, formData)).data
}

async function setFilePostTest(_token, file, name, type, id_, urls) {
    let formData = new FormData()
    formData.append(columns._token, _token)
    formData.append(columns.odeme_id, id_)
    formData.append(
        'file',
        {
            uri: file,
            name: name,
            type: type
        })
    return (await CommonAPI.post(urls, formData)).data
}

async function setOdemeOnay(_token, token, user_id, rol, yonetim, redSebebi = "", urls) {
    let formData = new FormData()
    formData.append(columns._token, _token)
    formData.append(columns.user_token, token)
    formData.append(columns.user_id_post, user_id)
    formData.append(columns.user_rol, rol)
    formData.append(columns.yonetim, yonetim)
    redSebebi !== "" && formData.append(columns.red_sebep, redSebebi)
    console.log("formData : ",formData);
    return (await CommonAPI.post(urls, formData)).data
}

async function setProjeAdd(_token, token, user_id, proje_id, urls) {
    let formData = new FormData()
    formData.append(columns._token, _token)
    formData.append(columns.user_token, token)
    formData.append(columns.user_id_post, user_id)
    formData.append(columns.proje_id, proje_id)
    return (await CommonAPI.post(urls, formData)).data
}

async function setOdeme(deviceToken, userToken, projeId, userId, santiyeSef, dosyalar, dinamikdata, acil, urls) {
    let formData = new FormData()
    formData.append(columns._token, deviceToken)
    formData.append(columns.user_token, userToken)
    formData.append(columns.proje_id, projeId)
    formData.append(columns.user_id_post, userId)
    formData.append(columns.santiye_sefi, santiyeSef)
    formData.append(columns.dosyalar, dosyalar)
    formData.append(columns.odemeler, JSON.stringify(dinamikdata))
    formData.append(columns.odemeler_acil, acil)
    return (await CommonAPI.post(urls, formData)).data

}

async function setMasrafAdd(_token, token, masraf_adi, departman_id, urls) {
    let formData = new FormData()
    formData.append(columns._token, _token)
    formData.append(columns.user_token, token)
    formData.append(columns.masraf_adi, masraf_adi)
    formData.append(columns.departman_id, departman_id)
    return (await CommonAPI.post(urls, formData)).data
}

async function setFirmaAdd(_token, token, firma_adi, firma_vkn, urls) {
    let formData = new FormData()
    formData.append(columns._token, _token)
    formData.append(columns.user_token, token)
    formData.append(columns.firma_ad, firma_adi)
    formData.append(columns.firma_vkn, firma_vkn)
    return (await CommonAPI.post(urls, formData)).data
}

async function setKullaniciAdd(_token, token, kullaniciName, kullaniciEmail, kullaniciPass, kullaniciRole, urls) {
    let formData = new FormData()
    formData.append(columns._token, _token)
    formData.append(columns.user_token, token)
    formData.append(columns.kullanici_name, kullaniciName)
    formData.append(columns.kullanici_email, kullaniciEmail)
    formData.append(columns.kullanici_pass, kullaniciPass)
    formData.append(columns.kullanici_rol, kullaniciRole)
    return (await CommonAPI.post(urls, formData)).data
}

async function setDepartmanAdd(_token, token, departman_adi, urls) {
    let formData = new FormData()
    formData.append(columns._token, _token)
    formData.append(columns.user_token, token)
    formData.append(columns.departman_adi, departman_adi)
    // console.log("form data : ", formData);
    return (await CommonAPI.post(urls, formData)).data
}

async function setSantiyeAdd(_token, token, firmaName, santiyeName, sehirName, projeKodu, urls) {
    let formData = new FormData()
    formData.append(columns._token, _token)
    formData.append(columns.user_token, token)
    formData.append(columns.firma_id, firmaName)
    formData.append(columns.santiye_ad, santiyeName)
    formData.append(columns.sehir, sehirName)
    formData.append(columns.proje_kodu, projeKodu)
    // console.log(formData);
    return (await CommonAPI.post(urls, formData)).data
}

async function setDellGlobal(_token, token, url) {
    let formData = new FormData()
    formData.append(columns._token, _token)
    formData.append(columns.user_token, token)
    return (await CommonAPI.post(url, formData)).data
}

async function setDellGlobalGet(url) {
    return (await CommonAPI.get(url))
}

function getFieldName(dataArr, id, targetCol) {
    let data = ""
    for (let index = 0; index < dataArr.length; index++) {
        if (Number(dataArr[index][columns.id]) === Number(id)) {
            data = dataArr[index][targetCol]
            break
        }
    }
    return data
}

function getNewMasrafList(dataArr, id, targetCol) {
    let data = []
    for (let index = 0; index < dataArr.length; index++) {
        if (Number(dataArr[index][columns.id]) === Number(id)) {
            data.push(dataArr[index][targetCol])
        }
    }
    return data
}

function getFieldId(dataArr, name, targetCol) {
    let id = 0
    for (let index = 0; index < dataArr.length; index++) {
        if (dataArr[index][targetCol] === name) {
            id = dataArr[index][columns.id]
            break
        }
    }
    return id
}


function getObjectToArray(objectData, columns = null) {
    const dataArr = []
    objectData.map((item) => {
        dataArr.push(columns ? item[columns] : item)
    })
    return dataArr
}

function getObjectToArray2(objectData, columns_ = null, dinamikdataregister) {
    const dataArr = []
    objectData.map((item) => {
        if (Number(dinamikdataregister) === Number(item[columns.departman_id])) {
            dataArr.push(columns_ ? item[columns_] : item)
        }
    })
    return dataArr
}

export {
    setRegister,
    getSantiyeAll,
    setDellGlobal,
    getObjectToArray,
    getToken,
    getMasrafAll,
    getFieldId,
    getFieldName,
    setMasrafAdd,
    setSantiyeAdd,
    getDepartmanlarAll,
    setDepartmanAdd,
    getFirmalarAll,
    setFirmaAdd,
    setToken,
    getKullaniciAll,
    setKullaniciAdd,
    setLogin,
    getmasrafMerDepAll,
    setOdeme,
    getUserAndProject,
    setProjeAdd,
    getIslemler,
    setOdemeOnay,
    getObjectToArray2,
    setDellGlobalGet,
    setFilePostTest,
    setTutarRevize_
}

