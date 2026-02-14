const tbody = document.querySelector("tbody");
const form = document.querySelector("form");
const submitbutton = document.querySelector("form>button");

function deleteRecord(){
    console.log("delete clicked");
}

function addEmployee(employee){
    const tr = document.createElement("tr");
    for(let key in employee){
        const td =document.createElement("td");
        td.innerText = employee[key]
        tr.appendChild(td);
        }


        // <td><button>delete</button><button>edit</button></td>

        const options = document.createElement("td");
       let deletebutton =document.createElement("button");
       deletebutton.innerText = "delete";

       let editButton = document.createElement("button");
       editButton.innerText = "edit";


      deletebutton.addEventListener("click", deleteRecord);
      editButton.addEventListener("click",onEditClick);
       


       options.appendChild(deletebutton);
       options.appendChild(editButton);
       tr.appendChild(options);
       tbody.appendChild(tr);
    //    options.appendChild(editButton);
    //    tr.appendChild(options)


}

function onSubmitForm(event){
    event.preventDefault();
    let employeeData = {
        name: form["name"].value,
        companyName:form["companyName"].value,
        salary:form["salary"].value,
        gender:form["gender"].value,
        role:form["role"].value,
        email:form["email"].value


    }
    if(editOptions.isEditing){
        editEmployee(employeeData);
    }else{
    addEmployee(employeeData);
    }
    form.reset();

}
form.addEventListener("submit",onSubmitForm);

















// addEmployee({
//     name:"aravind",
//     email:"prasannakutcharlapati@gmail.com",
//     salary:"10",
//     companyNmae:"acciojob",
//     role:"SDE",
//     gender:"Male"

// });

