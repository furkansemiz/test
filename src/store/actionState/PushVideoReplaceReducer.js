import { SET_DATA_VIDEO_REPLACE } from "./ActionsReducer";

export const initialPush = {
    videoReplaceR: false
}

function pushVideoReplaceReducer(state = initialPush, action) {
    switch (action.type) {
        case SET_DATA_VIDEO_REPLACE:
            return {
                videoReplaceR: action.payload
            }
        default:
            return state
    }
}

export default pushVideoReplaceReducer
