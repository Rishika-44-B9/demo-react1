export function Arrow(){
    function abc(){
        alert("click to call function");

    }
    const fruit=()=>
    {
        alert("Example of Arrow function")
    }
    return(
        <>
        <h1>Example of Arrow function</h1>
        <button onclick={abc}>click to call function</button>
         <button onclick={()=>fruit()}>Arrow function</button>
         <button onclick={()=>fruit("click on Apple")}>Apple</button>
         </>
        
    )
}
export default Arrow