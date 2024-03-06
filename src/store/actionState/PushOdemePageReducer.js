import { SET_ODEME, SET_ODEME_CLEAR } from "./ActionsReducer";

export const initialPush = {
    pageOdemeR: []
}

function PushOdemePageReducer(state = initialPush, action) {
    switch (action.type) {
        case SET_ODEME:
            return {
                pageOdemeR: action.payload
            }
        case SET_ODEME_CLEAR:
            return {
                pageOdemeR: []
            }
        default:
            return state
    }
}

export default PushOdemePageReducer
