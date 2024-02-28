import { SET_USERS, SET_USERS_CLEAR } from "./ActionsReducer";

export const initialPush = {
    usersR: [
        {
            id: 0,
            name: "",
            soyad: "",
            email: "",
            city: "",
            telefon: "",
            pass: "",
        }
    ]
}

function pushUsersReducer(state = initialPush, action) {
    switch (action.type) {
        case SET_USERS:
            return {
                usersR: [action.payload]
            }
        case SET_USERS_CLEAR:
            return {
                usersR: []
            }
        default:
            return state
    }
}

export default pushUsersReducer
