import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
// import { fetchUser, editUser, createUser } from "../actions_OLD/userActions"; // ท่าเก่า
import { fetchUser, editUser, createUser } from "../reducers/userSlice"; // ท่าใหม่

import { useDispatch, useSelector } from "react-redux";

function UserEdit() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const currentUser = useSelector((state) => state.user.currentUser);
    const [userData, setUserData] = useState({
        name: "",
        email: "",
        phone: "",
    });

    useEffect(() => {
        if (id) {
            dispatch(fetchUser(id));
        }
    }, [id, dispatch]);

    useEffect(() => {
        if (currentUser) {
            setUserData(currentUser);
        }
    }, [currentUser]);

    const handleChange = (e) => {
        setUserData({ ...userData, [e.target.name]: e.target.value });
    };

    const handleSave = () => {
        if (id) {
            const res = dispatch(editUser(userData));

            if (res.success) {
                alert("แก้ไขสำเร็จ");
            }
        } else {
            const res = dispatch(createUser(userData));

            if (res.success) {
                alert("เพิ่มสำเร็จ");
            }
        }
    };

    return (
        <div style={{ display: "grid", gap: "8px", width: "fit-content", padding: "10px" }}>
            <div>UserEdit {id}</div>
            <input
                type="text"
                name="name"
                value={userData.name}
                onChange={handleChange}
                placeholder="name"
                style={{ padding: 6 }}
            />
            <input
                type="text"
                name="email"
                value={userData.email}
                onChange={handleChange}
                placeholder="email"
                style={{ padding: 6 }}
            />
            <input
                type="text"
                name="phone"
                value={userData.phone}
                onChange={handleChange}
                placeholder="phone"
                style={{ padding: 6 }}
            />
            <button style={{ padding: 6 }} onClick={handleSave}>
                Submit
            </button>
        </div>
    );
}

export default UserEdit;
