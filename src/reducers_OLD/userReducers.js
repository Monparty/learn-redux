import { ActionType } from "../actions_OLD/userActions";

const initState = {
    users: [],
    currentUser: null,
};

const userReducer = (state = initState, action) => {
    switch (action.type) {
        case ActionType.FETCH_USERS:
            return {
                ...state,
                users: action.payload,
            };
        case ActionType.FETCH_USER:
            return { ...state, currentUser: action.payload };
        case ActionType.CREATE_USER:
            return { ...state, users: [...state.users, action.payload] };
        case ActionType.EDIT_USER:
            return {
                ...state,
                users: state.users.map((user) => (user.id === action.payload.id ? action.payload : user)),
            };
        case ActionType.DELETE_USER:
            return {
                ...state,
                users: state.users.filter((user) => user.id !== action.payload.id),
            };
        default:
            return state;
    }
};

export default userReducer;
