import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
// import { fetchUsers, deleteUser } from "../actions_OLD/userActions"; // ท่าเก่า
import { fetchUsers, deleteUser } from "../reducers/userSlice"; // ท่าใหม่

function UserList() {
    const users = useSelector((state) => state.user.users);
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch]);

    return (
        <div style={{ padding: 10 }}>
            UserList{" "}
            <a href="https://www.youtube.com/watch?v=P54huimnQNY&t=70s" target="_blank">
                47:12
            </a>
            <div style={{ width: "fit-content", padding: 2 }}>
                {users.map((user, index) => (
                    <div
                        key={index}
                        style={{ display: "flex", gap: "8px", padding: 2, border: "1px solid", marginBottom: "4px" }}
                    >
                        <div>{user.name}</div>
                        <div>{user.email}</div>
                        <div>{user.phone}</div>|<button onClick={() => dispatch(deleteUser(user.id))}>delete</button>
                        <Link to={`/edit/${user.id}`}>
                            <button>edit</button>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default UserList;
