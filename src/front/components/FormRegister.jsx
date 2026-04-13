import React, { useState } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

const FormRegister = () => {
    const { dispatch } = useGlobalReducer();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function sendData(e) {
        e.preventDefault();
        const requestOptions = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        };

        fetch(import.meta.env.VITE_BACKEND_URL + "/api/singup", requestOptions)
            .then(response => response.json())
            .then(data => {
                console.log(data);
                if (data.msg === "Usaurio creado") {
                    dispatch({ type: "set_register", payload: false });
                }
            });
    }

    return (
        <div className="container">
            <form className="mx-auto" onSubmit={sendData}>
                <div className="mb-3">
                    <label htmlFor="registerEmail" className="form-label">Email address</label>
                    <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="form-control" id="registerEmail" />
                </div>
                <div className="mb-3">
                    <label htmlFor="registerPassword" className="form-label">Password</label>
                    <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="form-control" id="registerPassword" />
                </div>
                <button type="submit" className="btn btn-success">Register</button>
            </form>
        </div>
    );
};

export default FormRegister;