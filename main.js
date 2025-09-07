let form = document.getElementById("addForm")
let list = document.getElementById("items")
let filter = document.getElementById("input")




form.addEventListener("submit", (e)=>{

    e.preventDefault()
    let input = document.getElementById('item').value
    if(input.length===0){
alert("fill the fields")
return;

    }
let li = document.createElement("li")
let node = document.createTextNode(input)
li.appendChild(node)
li.className = "list-group-item"
let btn = document.createElement("button")
btn.appendChild(document.createTextNode("X"))
btn.className = 'btn btn-danger btn-sm float-right delete'
li.appendChild(btn)
list.appendChild(li)
document.getElementById("item").value = ''


})


list.addEventListener("click", function(e){
if(e.target.classList.contains('delete')){

if(confirm("are u sure")){
    list.removeChild(e.target.parentElement)
}
}
})

filter.addEventListener("input",(e) =>{
let inputValue = e.target.value.toLowerCase()
Array.form(list.children).forEach(item => {

    if(item.firstChild.textContent.toLowerCase().includes(inputValue)){
        item.style.display ="block"
    }else{
   item.style.display ="none"
    }
    
});

} )



