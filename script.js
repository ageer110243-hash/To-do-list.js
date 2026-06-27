const input = document.getElementById("taskinput");
const button = document.getElementById("addBtn");
const list = document.getElementById("tasklist");


button.addEventListener("click", ()=>{
   const taskTest = input.value ;

   if(taskTest == ""){
    alert("please enter task first")
    return;
   }

  let li = document.createElement("li");
  let span = document.createElement("span");
  span.innerText = taskTest
  let btn = document.createElement("button");
  btn.innerText = "REMOVE";

  li.appendChild(span)
  li.appendChild(btn)

  list.appendChild(li)
  input.value = "";
  
  btn.addEventListener("click", ()=>{
    li.remove();
  })

}
)
