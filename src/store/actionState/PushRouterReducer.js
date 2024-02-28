import { SET_ROUTER, SET_ROUTER_CLEAR } from "./ActionsReducer";

export const initialPush = {
    routerR: "dravers"
}

function pushUsersReducer(state = initialPush, action) {
    switch (action.type) {
        case SET_ROUTER:
            return {
                routerR: "dravers"
            }
        case SET_ROUTER_CLEAR:
            return {
                routerR: "authStackNavigator"
            }
        default:
            return state
    }
}

export default pushUsersReducer
