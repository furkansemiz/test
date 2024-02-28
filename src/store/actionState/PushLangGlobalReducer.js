import { SET_LANG} from "./ActionsReducer";

export const initialPush = {
    langR: []
}

function userLangGlobalReducer(state = initialPush, action) {
    switch (action.type) {
        case SET_LANG:
            return {
                langR: action.payload
            }
        default:
            return state
    }
}

export default userLangGlobalReducer
