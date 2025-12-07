const formE1 = document.querySelector(".form");

const inputE1 = document.querySelector(".input");

const ulEl = document.querySelector(".list");

let list = JSON.parse(localStorage.getItem("list")) ;// getting stored list from local storage

formE1.addEventListener("submit", (event)=>{
    event.preventDefault();
    // console.log(inputE1.value);
    toDoList(); // calling toDoList function
});// prevent form from submitting


function toDoList(task){

   let newTask = inputE1.value;
   if (task){
    newTask = task.name;
   } // getting input value
   const liE1 = document.createElement("li"); // creating li element
    if (task && task.checked){
        liE1.classList.add("checked");
    } // checking if task is checked in local storage

   liE1.innerText = newTask; // adding input value to li
   ulEl.appendChild(liE1); // adding li to ul
   inputE1.value = ""; // clearing input value

   const checkBtnE1 = document.createElement("div");
    checkBtnE1.innerHTML = '<i class="fa-solid fa-check"></i>';
    liE1.appendChild(checkBtnE1);

    const deleteBtnE1 = document.createElement("div");
    deleteBtnE1.innerHTML = '<i class="fa-solid fa-trash-can"></i>';
    liE1.appendChild(deleteBtnE1);

    checkBtnE1.addEventListener("click", ()=>{
        liE1.classList.toggle("checked");
        updateLocalStorage();
    })

    deleteBtnE1.addEventListener("click",()=>{
        ulEl.removeChild(liE1);
        updateLocalStorage();
    })

}

function updateLocalStorage(){
    const liE1s = document.querySelectoreAll("li");
    let list = []
    liE1s.forEach(liE1 =>{
        list.push({
            name:liE1.innerText,
            checked: liE1.classList.contains("checked")
        })
    })
    localStorage.setItem("list", JSON.stringify(list));

}
