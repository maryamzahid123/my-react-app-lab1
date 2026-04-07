import { useState } from "react";
function StudentManager() {

const [student, setStudent] = useState ([]);
const [name, setName] = useState ([]);
const [age, setAge] = useState ([]);
const [grade, setGrade] = useState ([]);
const [editID, seteditID] = useState (null);
const [editname, seteditname] = useState ([]);
const [editage, seteditage] = useState ([]);
const [editgrade, seteditgrade] = useState ([]);

function handleadd() {
if(!name || !age || !grade) return;
const newStudent ={id : Date.now(), name, age, grade};
setStudent([...student, newStudent])
setName(''); setAge(''); setGrade(''); 
}

function handledelete(ID) {
setStudent(student.filter(s => s.ID !== ID));
}

function handlestartedit(student) {
seteditID(student.ID);
seteditname(student.name);
seteditage(student.age);
seteditgrade(student.grade);
}

function handlesaveedit() {

}
}
export default StudentManager;