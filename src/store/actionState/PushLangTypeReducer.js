
import { defauldLang } from "../../staticData/StaticVariableMethod";
import { SET_LANG_TYPE} from "./ActionsReducer";

export const initialPush = {
    langT_R: defauldLang.defauld
}

function userLangTypeReducer(state = initialPush, action) {
    switch (action.type) {
        case SET_LANG_TYPE:
            return {
                //  pushData: [...state.pushData, action.payload]
                langT_R: action.payload
            }
        default:
            return state
    }
}

export default userLangTypeReducer
