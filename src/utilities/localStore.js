const getStoreData = ()=>{
    const data = localStorage.getItem('readList')

    if(data){
        const readListData = JSON.parse(data)
        return readListData
    }else{
        return []
    }
}
const addToLocalStore = id =>{
const storedData = getStoreData()

if(storedData.includes(id)){
    alert("You Already Read this book")
}else{
    storedData.push(id)
    const addData = JSON.stringify(storedData)
    localStorage.setItem("readList", addData)
}

}

export {addToLocalStore};