export function State(){
    let data="Demo"
    function updata()
    {
        data="Example"
        alert(data);
    }
    return(
        <>
        <h1> State in react</h1>
        <h1>{data}</h1>
        <button onclick={updata}>Change value</button>
        
        </>
        
    )
}
export default State