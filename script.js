function addClick (){
    let input = document.getElementById("input");
    let inputValue = input.value.trim();

    // input Value jodi cole condition colbe 
    if (inputValue !== ""){
        let ul = document.getElementById("ulList");
        // li ekta tag 
        let li = document.createElement("li")
        li.className = "li-style"
        li.innerHTML = '<div class="checkInput"> <input type="checkbox">' + inputValue + '</div>'  + '<div class="editRemove" > <span class="editStyle" onclick=editTask(this) >Edit</span>  <button onclick="removeTask(this)" >Remove</button></div>'  ;
        ul.appendChild(li);
        input.value = "";

    }
    else{
        alert("Plase add a task");
    }

};

function removeTask (btn) {
    btn.closest("li").remove();
    // let li = btn.parentNode;
    // li.parentNode.removeChild(li);
}

// all remove task 
function removeClick(){
    let ul = document.getElementById("ulList");
    let checkBoxes = document.querySelectorAll('input[type = "checkbox"]:checked');

    checkBoxes.forEach(checkbox => {
        let li = checkbox.closest("li");
        li.remove();
    })
}
function editTask(editBtn){
    let edit = editBtn.closest("li");
    // task theke text ber kora 
    let editTask = edit.querySelector(".checkInput").textContent.trim();

    // input a bosano 
    let input = document.getElementById("input");
    input.value = editTask;
    edit.remove();


}