import React, { useCallback } from 'react';
import { Image } from "react-native";
import { colors_ } from './ColorStyle';

const style = {
    width: 18,
    height: 18,
    tintColor: colors_.color_black
}

const imagedel2 = useCallback(() => { return <Image style={{ ...style, width: 22, height: 22, right: 5, tintColor: colors_.color_orange }} resizeMode='contain' source={require('../images/del.png')}></Image> }, [])
const imagedel = useCallback(() => { return <Image style={{ ...style, tintColor: colors_.color_orange }} resizeMode='contain' source={require('../images/del.png')}></Image> }, [])
const imageedit = useCallback(() => { return <Image style={{ ...style, tintColor: colors_.color_blue }} resizeMode='contain' source={require('../images/edit.png')}></Image> }, [])
const imageexit = useCallback(() => { return <Image style={style} resizeMode='contain' source={require('../images/exit.png')}></Image> }, [])
const imagefirma = useCallback(() => { return <Image style={{ ...style }} resizeMode='contain' source={require('../images/firma.png')}></Image> }, [])
const imagekullanici = useCallback(() => { return <Image style={style} resizeMode='contain' source={require('../images/kullanici.png')}></Image> }, [])
const imagemdep = useCallback(() => { return <Image style={style} resizeMode='contain' source={require('../images/mdep.png')}></Image> }, [])
const imagemmas = useCallback(() => { return <Image style={style} resizeMode='contain' source={require('../images/mmas.png')}></Image> }, [])
const imageodeme = useCallback(() => { return <Image style={style} resizeMode='contain' source={require('../images/odeme.png')}></Image> }, [])
const imagesantiye = useCallback(() => { return <Image style={style} resizeMode='contain' source={require('../images/santiye.png')}></Image> }, [])
const imageup = useCallback(() => { return <Image style={{ ...style, width: 22, height: 22 }} resizeMode='contain' source={require('../images/up.png')}></Image> }, [])
const imagelogo = useCallback(() => { return <Image style={{ width: '100%', height: '100%' }} resizeMode='contain' source={require('../images/logo.png')}></Image> }, [])
const imagecheck = useCallback(() => { return <Image style={{ width: 16, height: 16, tintColor: colors_.color_green }} resizeMode='contain' source={require('../images/check.png')}></Image> }, [])
const imageclose = useCallback(() => { return <Image style={{ width: 16, height: 16, tintColor: colors_.color_orange }} resizeMode='contain' source={require('../images/close.png')}></Image> }, [])
const imageback = useCallback(() => { return <Image style={{ width: 10, height: 10 }} resizeMode='contain' source={require('../images/back.png')}></Image> }, [])
const imageback2 = useCallback(() => { return <Image style={{ width: 24, height: 24 }} resizeMode='contain' source={require('../images/back.png')}></Image> }, [])
const imagemenu = useCallback(() => { return <Image style={{ left: 10, width: 20, height: 20 }} resizeMode='contain' source={require('../images/menu.png')}></Image> }, [])
const imageright = useCallback(() => { return <Image style={{ width: 12, height: 12 }} resizeMode='contain' source={require('../images/right.png')}></Image> }, [])
const imagedots = useCallback(() => { return <Image style={{ ...style }} resizeMode='contain' source={require('../images/dots.png')}></Image> }, [])
const imageattach = useCallback(() => { return <Image style={{ ...style }} resizeMode='contain' source={require('../images/attach.png')}></Image> }, [])
const imagecalendar = useCallback(() => { return <Image style={{ ...style }} resizeMode='contain' source={require('../images/calendar.png')}></Image> }, [])
const imagemail = useCallback(() => { return <Image style={{ ...style, width: 24, height: 24 }} resizeMode='contain' source={require('../images/mail.png')}></Image> }, [])
const imagesearch = useCallback(() => { return <Image style={{ ...style }} resizeMode='contain' source={require('../images/search.png')}></Image> }, [])
const imageupload = useCallback(() => { return <Image style={{ ...style }} resizeMode='contain' source={require('../images/upload.png')}></Image> }, [])
const imagecamera = useCallback(() => { return <Image style={{ ...style }} resizeMode='contain' source={require('../images/camera.png')}></Image> }, [])
const imagefiles = useCallback(() => { return <Image style={{ ...style }} resizeMode='contain' source={require('../images/files.png')}></Image> }, [])
const imagesee = useCallback(() => { return <Image style={{ ...style }} resizeMode='contain' source={require('../images/see.png')}></Image> }, [])
const imagedownload = useCallback(() => { return <Image style={{ ...style }} resizeMode='contain' source={require('../images/download.png')}></Image> }, [])
const imagepassword = useCallback(() => { return <Image style={{ ...style }} resizeMode='contain' source={require('../images/password.png')}></Image> }, [])

export {
    imagepassword,
    imagesee,
    imagedownload,
    imagecamera,
    imagefiles,
    imageupload,
    imagedel2,
    imageback2,
    imagesearch,
    imagemail,
    imageattach,
    imagecalendar,
    imagedots,
    imageright,
    imagemenu,
    imageback,
    imagecheck,
    imageclose,
    imagedel,
    imageedit,
    imageexit,
    imagefirma,
    imagekullanici,
    imagemdep,
    imagemmas,
    imageodeme,
    imagesantiye,
    imageup,
    imagelogo
}