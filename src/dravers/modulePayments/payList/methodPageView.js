
import "intl";
import "intl/locale-data/jsonp/tr";
import { columns } from "../../../config/ApiTablesCol";
import { colors_ } from "../../../staticData/ColorStyle";
import React from "react";
import { Text } from "react-native";
import { View } from "react-native";
import { lblSize } from "../../../staticData/SizeStyle";
import { rolesTag, strParser } from "../../../staticData/StaticVariableMethod";
import { getFieldName } from "../../../config/ApiHelper";
import { onayListColor } from "./methodPage";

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
                <Text style={{ fontSize: 11, color: colors_.color_black, fontWeight: '500', color: onayListColor(Number(item[columns.malikontrol_onay])) }}>{rolesTag.rol_Mali_Kontrol_}</Text>
                <Text style={{ fontSize: 11, color: colors_.color_black, fontWeight: '500', color: onayListColor(Number(item[columns.yonetim1_onay])) }}>{rolesTag.rol_Yntm_1_}</Text>
                <Text style={{ fontSize: 11, color: colors_.color_black, fontWeight: '500', color: onayListColor(Number(item[columns.yonetim2_onay])) }}>{rolesTag.rol_Yntm_2_}</Text>
                <Text style={{ fontSize: 11, color: colors_.color_black, fontWeight: '500', color: onayListColor(Number(item[columns.yonetim3_onay])) }}>{rolesTag.rol_Yntm_3_}</Text>
                <Text style={{ fontSize: 11, color: colors_.color_black, fontWeight: '500', color: onayListColor(Number(item[columns.finans_onay])) }}>{rolesTag.rol_Finans_}</Text>
            </View>
        </View>
    </View>
}

const redSonuclari = (item, targetDest,kullanicilar) => {
    if (item[targetDest + "_onay"] === "2") {
        return <View style={{ borderColor: 'red', marginBottom: 10, width: '100%', justifyContent: 'center', alignItems: 'flex-start', borderRadius: 4, borderWidth: 1, opacity: 0.7, padding: 5 }}>
            <Text style={{ color: 'red', fontWeight: '500', width: '100%', textAlign: 'left' }}>Reddedildi : {getFieldName(kullanicilar, item[targetDest + "_onay_kadi"], columns.user_name)}</Text>
            <Text style={{ color: 'red', fontWeight: '500', width: '100%', textAlign: 'left' }}>Sebep : {item[targetDest + "_red_sebep"]}</Text>
        </View>
    }
}


export {
    onayList,
    redSonuclari
}

