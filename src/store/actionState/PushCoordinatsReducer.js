import { SET_COORDINATE,SET_COORDINATE_DEL } from "./ActionsReducer";

export const initialPush = {
    coorR: []
}

function pushCoordinateReducer(state = initialPush, action) {
    switch (action.type) {
        case SET_COORDINATE:
            return {
                coorR: [action.payload]
            }
        case SET_COORDINATE_DEL:
            return {
                coorR: []
            }
        default:
            return state
    }
}

export default pushCoordinateReducer
