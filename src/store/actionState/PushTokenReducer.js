import { SET_TOKEN } from "./ActionsReducer";

export const initialPush = {
    usersToken: []
}

function pushTokenReducer(state = initialPush, action) {
    switch (action.type) {
        case SET_TOKEN:
            return {
                usersToken: action.payload
            }
        default:
            return state
    }
}

export default pushTokenReducer
