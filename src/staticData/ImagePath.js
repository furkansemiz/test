import React from 'react';
import { Image } from "react-native";
import { colors_ } from './ColorStyle';

const style = {
    width: 18,
    height: 18,
    tintColor: colors_.color_black
}

function imagedel2() { return <Image style={{ ...style,width:22,height:22,right:5, tintColor:colors_.color_orange }} resizeMode='contain' source={require('../images/del.png')}></Image> }
function imagedel() { return <Image style={{ ...style, tintColor:colors_.color_orange }} resizeMode='contain' source={require('../images/del.png')}></Image> }
function imageedit() { return <Image style={{...style,tintColor:colors_.color_blue}} resizeMode='contain' source={require('../images/edit.png')}></Image> }
function imageexit() { return <Image style={style} resizeMode='contain' source={require('../images/exit.png')}></Image> }
function imagefirma() { return <Image style={{ ...style }} resizeMode='contain' source={require('../images/firma.png')}></Image> }
function imagekullanici() { return <Image style={style} resizeMode='contain' source={require('../images/kullanici.png')}></Image> }
function imagemdep() { return <Image style={style} resizeMode='contain' source={require('../images/mdep.png')}></Image> }
function imagemmas() { return <Image style={style} resizeMode='contain' source={require('../images/mmas.png')}></Image> }
function imageodeme() { return <Image style={style} resizeMode='contain' source={require('../images/odeme.png')}></Image> }
function imagesantiye() { return <Image style={style} resizeMode='contain' source={require('../images/santiye.png')}></Image> }
function imageup() { return <Image style={{ ...style, width: 22, height: 22 }} resizeMode='contain' source={require('../images/up.png')}></Image> }
function imagelogo() { return <Image style={{ width: '100%', height: '100%' }} resizeMode='contain' source={require('../images/logo.png')}></Image> }
function imagecheck() { return <Image style={{ width: 16, height: 16, tintColor: colors_.color_green }} resizeMode='contain' source={require('../images/check.png')}></Image> }
function imageclose() { return <Image style={{ width: 16, height: 16, tintColor: colors_.color_orange }} resizeMode='contain' source={require('../images/close.png')}></Image> }
function imageback() { return <Image style={{ width: 10, height: 10 }} resizeMode='contain' source={require('../images/back.png')}></Image> }
function imageback2() { return <Image style={{ width: 24, height: 24 }} resizeMode='contain' source={require('../images/back.png')}></Image> }
function imagemenu() { return <Image style={{ left: 10, width: 20, height: 20 }} resizeMode='contain' source={require('../images/menu.png')}></Image> }
function imageright() { return <Image style={{ width: 12, height: 12 }} resizeMode='contain' source={require('../images/right.png')}></Image> }
function imagedots() { return <Image style={{ ...style }} resizeMode='contain' source={require('../images/dots.png')}></Image> }
function imageattach() { return <Image style={{ ...style }} resizeMode='contain' source={require('../images/attach.png')}></Image> }
function imagecalendar() { return <Image style={{ ...style }} resizeMode='contain' source={require('../images/calendar.png')}></Image> }
function imagemail() { return <Image style={{ ...style, width: 24, height: 24 }} resizeMode='contain' source={require('../images/mail.png')}></Image> }
function imagesearch() { return <Image style={{ ...style }} resizeMode='contain' source={require('../images/search.png')}></Image> }
function imageupload() { return <Image style={{ ...style }} resizeMode='contain' source={require('../images/upload.png')}></Image> }
function imagecamera() { return <Image style={{ ...style }} resizeMode='contain' source={require('../images/camera.png')}></Image> }
function imagefiles() { return <Image style={{ ...style }} resizeMode='contain' source={require('../images/files.png')}></Image> }
function imagesee() { return <Image style={{ ...style }} resizeMode='contain' source={require('../images/see.png')}></Image> }
function imagedownload() { return <Image style={{ ...style }} resizeMode='contain' source={require('../images/download.png')}></Image> }
function imagepassword() { return <Image style={{ ...style }} resizeMode='contain' source={require('../images/password.png')}></Image> }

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