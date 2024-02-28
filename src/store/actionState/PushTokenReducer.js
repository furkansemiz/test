import { SET_TOKEN,SET_TOKEN_CLEAR } from "./ActionsReducer";

export const initialPush = {
     tokenR: []
}

function pushDataReducer(state = initialPush, action) {
    switch (action.type) {
        case SET_TOKEN:
            return {
                tokenR: [action.payload]
            }
            case SET_TOKEN_CLEAR:
                return {
                    tokenR: []
                }
        default:
            return state
    }
}

export default pushDataReducer
