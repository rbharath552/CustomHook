import { useContext } from "react";
import AuthContext from "./AuthContext";

const Auth=()=>{
    return useContext(AuthContext)
}
export default Auth;