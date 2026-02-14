
let editOptions = {
    isEditing: false,
    rowElement: null
}




function onEditClick(event) {
    // alert("clicked on edit button");
    const row = event.target.parentNode.parentNode;
    // console.log(row);
    const cells = row.querySelectorAll("td");
    // console.log(cells);
    const employinfo = {
        name: cells[0].innerText,
        companyName: cells[1].innerText,
        salary: cells[2].innerText,
        gender: cells[3].innerText,
        role: cells[4].innerText,
        email: cells[5].innerText,
    }
    // console.log(employinfo);
    preFillForm(employinfo);

    editOptions = {
        isEditing: true,
        rowElement: row


    }
    submitbutton.innerText = "update";

}

// prefillForm:: takes an employeee  object and fills all the inputs inside forms.

function preFillForm(employee) {
    form.name.value = employee.name;
    form.email.value = employee.email;
    form.salary.value = employee.salary;
    form.gender.value = employee.gender;
    form.companyName.value = employee.companyName;

}

//  preFillForm(employinfo);


function editEmployee(employee) {
    // alert("we are in the edit employeee");
    const rowElement = editOptions.rowElement;
    let cells = rowElement.querySelectorAll("td");
    cells[0].innerText = employee.name;
    cells[1].innerText = employee.companyName;
    cells[2].innerText = employee.salary;
    cells[3].innerText = employee.gender;
    cells[4].innerText = employee.role;
    cells[5].innerText = employee.email;

  submitbutton.innerText = "Add Employee"

  editOptions ={
    isEditing:false,
    rowElement:null
  }

}