import axios from "axios";

export const ActionType = {
    FETCH_USERS: "FETCH_USERS",
    FETCH_USER: "FETCH_USER",
    CREATE_USER: "CREATE_USER",
    EDIT_USER: "EDIT_USER",
    DELETE_USER: "DELETE_USER",
};

const apiUrl = "https://69abf3c89ca639a5217dd257.mockapi.io/users";

export const fetchUsers = () => async (dispatch) => {
    try {
        const res = await axios.get(`${apiUrl}`);

        dispatch({
            type: ActionType.FETCH_USERS,
            payload: res.data,
        });
    } catch (error) {
        console.log("error", error);
        dispatch({
            type: ActionType.FETCH_USERS_ERROR,
        });
    }
};

export const fetchUser = (userId) => async (dispatch) => {
    const res = await axios.get(`${apiUrl}/${userId}`);
    dispatch({ type: ActionType.FETCH_USER, payload: res.data });
};

export const createUser = (user) => async (dispatch) => {
    try {
        const res = await axios.post(apiUrl, user);
        dispatch({ type: ActionType.CREATE_USER, payload: res.data });
        return { success: true };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

export const editUser = (user) => async (dispatch) => {
    try {
        const res = await axios.put(`${apiUrl}/${user.id}`, user);
        dispatch({ type: ActionType.EDIT_USER, payload: res.data });
        return { success: true };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

export const deleteUser = (userId) => async (dispatch) => {
    await axios.delete(`${apiUrl}/${userId}`);
    dispatch({ type: ActionType.DELETE_USER, payload: userId });
};
