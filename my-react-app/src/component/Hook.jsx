import { useState } from "react";
function Hook(){
a=20;
const[a,setdata]=useState("Hellow");
function fun(){
setdata("Change value")

}


return(
    <>
    <h1>Status of value</h1>
    <h1>{a}</h1>
    <button onclik={fun}>Click</button>
    </>
)
}

export default Hook

