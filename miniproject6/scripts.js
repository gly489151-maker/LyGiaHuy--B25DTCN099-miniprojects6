let employees=[]
let id=1
let editId=null

let form=document.getElementById("form")
let nameInput=document.getElementById("name")
let dobInput=document.getElementById("dob")
let emailInput=document.getElementById("email")
let addressInput=document.getElementById("address")

let tableBody=document.getElementById("tableBody")
let total=document.getElementById("total")

let cancelBtn=document.getElementById("cancelBtn")

form.addEventListener("submit",function(e){

e.preventDefault()

let name=nameInput.value.trim()
let dob=dobInput.value
let email=emailInput.value.trim()
let address=addressInput.value.trim()

if(name==""||dob==""||email==""||address==""){
alert("Vui lòng điền đầy đủ thông tin")
return
}

let emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/

if(emailRegex.test(email)==false){
alert("Email không hợp lệ")
return
}

if(editId==null){

let employee={
id:id,
name:name,
dob:dob,
email:email,
address:address
}

employees.push(employee)

id++

}else{

for(let i=0;i<employees.length;i++){

if(employees[i].id==editId){

employees[i].name=name
employees[i].dob=dob
employees[i].email=email
employees[i].address=address

}

}

editId=null
cancelBtn.style.display="none"

}

showEmployees()

form.reset()

})

function showEmployees(){

tableBody.innerHTML=""

for(let i=0;i<employees.length;i++){

let e=employees[i]

let date=formatDate(e.dob)

let row=`
<tr>
<td>${e.id}</td>
<td>${e.name}</td>
<td>${date}</td>
<td>${e.email}</td>
<td>${e.address}</td>
<td>
<button class="edit" onclick="editEmployee(${e.id})">Sửa</button>
<button class="delete" onclick="deleteEmployee(${e.id})">Xóa</button>
</td>
</tr>
`

tableBody.innerHTML+=row

}

total.innerText=employees.length

}

function deleteEmployee(id){

if(confirm("Bạn có chắc muốn xóa không?")==false){
return
}

employees=employees.filter(function(e){
return e.id!=id
})

showEmployees()

}

function editEmployee(id){

let employee=employees.find(function(e){
return e.id==id
})

nameInput.value=employee.name
dobInput.value=employee.dob
emailInput.value=employee.email
addressInput.value=employee.address

editId=id

cancelBtn.style.display="inline-block"

window.scrollTo({
top:0,
behavior:"smooth"
})

}

cancelBtn.addEventListener("click",function(){

form.reset()

editId=null

cancelBtn.style.display="none"

})

function formatDate(date){

let d=new Date(date)

let day=d.getDate().toString().padStart(2,"0")
let month=(d.getMonth()+1).toString().padStart(2,"0")
let year=d.getFullYear()

return day+"/"+month+"/"+year

}