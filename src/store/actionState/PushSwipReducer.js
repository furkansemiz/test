import { SET_SWIP_POSITION } from "./ActionsReducer";

export const initialPush = {
    swipPosition: true
}

function pushSwipReducer(state = initialPush, action) {
    switch (action.type) {
        case SET_SWIP_POSITION:
            return {
                swipPosition: action.payload
            }
        default:
            return state
    }
}

export default pushSwipReducer
