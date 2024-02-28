import { SET_DATA, SET_DATA_CLEAR } from "./ActionsReducer";

export const initialPush = {
    dataR: [[]]
}

function pushDataReducer(state = initialPush, action) {
    switch (action.type) {
        case SET_DATA:
            return {
                dataR: [action.payload]
            }
        case SET_DATA_CLEAR:
            return {
                dataR: []
            }
        default:
            return state
    }
}

export default pushDataReducer
