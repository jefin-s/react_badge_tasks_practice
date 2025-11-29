const fetchuser=async ()=>{
    const response=await fetch('https://jsonplaceholder.typicode.com/posts')
    const data= await response.json()
    const ok=data.filter((item)=>item.id<=10).map((item)=>item.title)
    document.writeln(ok.join("<br>"))
    

}
fetchuser()