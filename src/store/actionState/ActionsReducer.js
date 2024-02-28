export const SET_TOKEN = "SET_TOKEN"
export const SET_TOKEN_CLEAR = "SET_TOKEN_CLEAR"
export const SET_USERS = "SET_USERS"
export const SET_USERS_CLEAR = "SET_USERS_CLEAR"
export const SET_LANG = "SET_LANG"
export const SET_LANG_TYPE = "SET_LANG_TYPE"
export const SET_ROUTER = "SET_ROUTER"
export const SET_ROUTER_CLEAR = "SET_ROUTER_CLEAR"
export const SET_SWIP_POSITION = "SET_SWIP_POSITION"
export const SET_DATA = "SET_DATA"
export const SET_DATA_CLEAR = "SET_DATA_CLEAR"
export const SET_DATA_VIDEO_REPLACE = "SET_DATA_VIDEO_REPLACE"
export const SET_COORDINATE = "SET_COORDINATE"
export const SET_COORDINATE_DEL = "SET_COORDINATE_DEL"

const set_coordinate = (data) => {
    return {
        type: SET_COORDINATE,
        payload: data
    }
}

const set_coordinate_del = (data) => {
    return {
        type: SET_COORDINATE_DEL,
        payload: data
    }
}

const set_data_replace = (data) => {
    return {
        type: SET_DATA_VIDEO_REPLACE,
        payload: data
    }
}

const set_data = (data) => {
    return {
        type: SET_DATA,
        payload: data
    }
}

const set_data_clear = () => {
    return {
        type: SET_DATA_CLEAR,
        payload: []
    }
}

const set_router = (data) => {
    return {
        type: SET_ROUTER,
        payload: data
    }
}

const set_swip = (data) => {
    return {
        type: SET_SWIP_POSITION,
        payload: data
    }
}

const set_router_clear = (data) => {
    return {
        type: SET_ROUTER_CLEAR,
        payload: data
    }
}

const set_token = (data) => {
    return {
        type: SET_TOKEN,
        payload: data
    }
}

const set_token_clear = (data) => {
    return {
        type: SET_TOKEN_CLEAR,
        payload: data
    }
}


const set_users = (data) => {
    return {
        type: SET_USERS,
        payload: data
    }
}

const set_users_clear = (data) => {
    return {
        type: SET_USERS_CLEAR,
        payload: data
    }
}

const set_lang_global = (data) => {
    return {
        type: SET_LANG,
        payload: data
    }
}

const set_lang_type = (data) => {
    return {
        type: SET_LANG_TYPE,
        payload: data
    }
}

export const ActionsReducer_ = {
    set_router,
    set_router_clear,
    set_token,
    set_token_clear,
    set_users,
    set_users_clear,
    set_lang_global,
    set_lang_type,
    set_swip,
    set_data,
    set_data_clear,
    set_data_replace,
    set_coordinate,
    set_coordinate_del
}
