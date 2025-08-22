import { useState } from "react";
import axios from "axios";

function HookDemo2() {

    const [formData, setFormData] = useState({})
    const [msg , setMsg] = useState(null)

    function inputData(e) {
        setFormData({...formData, [e.target.name]: e.target.value})
    }

    async function formHandler(event) {
        event.preventDefault();
        const res = await axios.post("http://localhost:8000/admin/addUser",formData)
        setMsg(res.data.msg);
        
    }

    return (
        <>
            <h1>Hook Demo 2</h1>
            <div align='center'>
                <form method="post" onSubmit={formHandler}>
                    User Name : <input type="text" name="unm" onChange={inputData} value={formData.unm} /><br />
                    Password  : <input type="password" name="pwd" onChange={inputData} value={formData.pwd} /><br />
                    Email : <input type="email" name="mailId" onChange={inputData} value={formData.mailId} /><br />
                    <input type="submit" name="subBtn" value="Submit" />
                </form>
                {msg && (
                    <p className="alert alert-success w-50 mx-auto">{msg}</p>)}
            </div>
        </>
    );
}
export default HookDemo2;
