export const SET_TOKEN = "SET_TOKEN"
export const SET_USERS = "SET_USERS"
export const SET_ODEME = "SET_ODEME"
export const SET_ODEME_CLEAR = "SET_ODEME_CLEAR"
export const SET_USERS_CLEAR = "SET_USERS_CLEAR"
export const SET_LANG = "SET_LANG"
export const SET_LANG_TYPE = "SET_LANG_TYPE"
export const SET_DATA = "SET_DATA"
export const SET_DATA_CLEAR = "SET_DATA_CLEAR"

const set_odeme = (data) => {
    return {
        type: SET_ODEME,
        payload: data
    }
}

const set_odeme_clear = (data) => {
    return {
        type: SET_ODEME_CLEAR,
        payload: data
    }
}

const set_token = (data) => {
    return {
        type: SET_TOKEN,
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
    set_users,
    set_users_clear,
    set_lang_global,
    set_lang_type,
    set_data,
    set_data_clear,
    set_token,
    set_odeme,
    set_odeme_clear
}
