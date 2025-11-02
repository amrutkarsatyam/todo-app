import React from 'react'
export default function Form({ add }) {
    const [task, setTask] = React.useState();
    return (
    <>
        <h1>form</h1>
        {/* preventdefault */}
        <form onSubmit={(e) => { e.preventDefault(); add(task) }}>
            <input type="text" onChange={(e) =>  setTask((prev)=>e.target.value) } />
            <button type="submit" >Add</button>
        </form>
    </>
    )
}