import { useState } from "react";
function Toggle()

{
    const[value,setvalue]=useState("Status ON");
    function fun(){
        setvalue("Status off");
    }
        return(
    <>
    <h1>Status of value</h1>
    <h1>{value}</h1>
    <button onclik={fun}>Click</button>
    </>


        )
}
export default Toggle