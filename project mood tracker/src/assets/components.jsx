// import { useState } from "react";
//  const MOODS = ['😄', '😢', '😡', '😴', '😍']

// function moodtracker()
// {
// const [moods, setmood] = useState([]);

// function addmood(emoji)
// {
// const time = new Date().toLocaleTimeString();
// setmood([...moods , {emoji, time}]);
// }

// return (
// <div>
//     <h2>How are you feeling?</h2>
//     <div>
//         {MOODS.map (emoji =>(
//        <button key = {emoji} onClick={() => addmood(emoji)}>
//         {emoji}
//        </button>
//         ))}
//     </div>
//         <p>Total entries: {moods.length}</p>
//         <ul>
//             {MOODS.map((entry, i)=>
//             <li key ={i}>{entry.emoji} - {entry.time}</li>
//             )}
//         </ul>
//         <button onClick={() => setmood([])}>
//             Clear All
//         </button>
// </div>

// );
// }
import { useState } from 'react';

function StudentManager() {

  const [students, setStudents] = useState([]);
  const [name, setName]   = useState('');
  const [age, setAge]     = useState('');
  const [grade, setGrade] = useState('');
  const [editId, setEditId]     = useState(null);
  const [editName, setEditName]   = useState('');
  const [editAge, setEditAge]     = useState('');
  const [editGrade, setEditGrade] = useState('');

  function handleAdd() {
    if (!name || !age || !grade) return;
    const newStudent = { id: Date.now(), name, age, grade };
    setStudents([...students, newStudent]);
    setName(''); setAge(''); setGrade('');
  }

  function handleDelete(id) {
    setStudents(students.filter(s => s.id !== id));
  }

  function handleEditStart(student) {
    setEditId(student.id);
    setEditName(student.name);
    setEditAge(student.age);
    setEditGrade(student.grade);
  }

  function handleEditSave() {
    setStudents(students.map(s =>
      s.id === editId
        ? { ...s, name: editName, age: editAge, grade: editGrade }
        : s
    ));
    setEditId(null);
  }

  return (
    <div>
      <h2>Student List Manager</h2>

      <input  value={name}  onChange={e => setName(e.target.value)}
              placeholder="Name" />
      <input  value={age}   onChange={e => setAge(e.target.value)}
              placeholder="Age" />
      <input  value={grade} onChange={e => setGrade(e.target.value)}
              placeholder="Grade" />
      <button onClick={handleAdd}>Add Student</button>

      <ul>
        {students.map(s => (
          <li key={s.id}>
            {editId === s.id ? (
              <span>
                <input value={editName}  onChange={e => setEditName(e.target.value)} />
                <input value={editAge}   onChange={e => setEditAge(e.target.value)} />
                <input value={editGrade} onChange={e => setEditGrade(e.target.value)} />
                <button onClick={handleEditSave}>Save</button>
              </span>
            ) : (
              <span>
                {s.name} | {s.age} | {s.grade}
                <button onClick={() => handleEditStart(s)}>Edit</button>
                <button onClick={() => handleDelete(s.id)}>Delete</button>
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentManager;
E