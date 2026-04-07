import { useState } from "react";
 const MOODS = ['😄', '😢', '😡', '😴', '😍']

function MoodTracker()
{
const [moods, setmood] = useState([]);

function addmood(emoji)
{
const time = new Date().toLocaleTimeString();
setmood([...moods , {emoji, time}]);
}

return (
<div>
    <h2>How are you feeling?</h2>
    <div>
        {MOODS.map (emoji =>(
       <button key = {emoji} onClick={() => addmood(emoji)}>
        {emoji}
       </button>
        ))}
    </div>
        <p>Total entries: {moods.length}</p>
        <ul>
            {MOODS.map((entry, i)=>
            <li key ={i}>{entry.emoji} - {entry.time}</li>
            )}
        </ul>
        <button onClick={() => setmood([])}>
            Clear All
        </button>
</div>

);

}