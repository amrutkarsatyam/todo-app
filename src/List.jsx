export default function List({ del, mark, todos }) {
    return (<>
        <h1>List</h1>
        <ul>
            {/* ul ke baad object bracket yaad rahega ? map use karna toh js me jaana {}   */}
            {
                todos.map(
                    (todo) =>
                    (
                        <>
                            {/* styling remember */}
                            <li style={{ textDecoration: todo.done ? "line-through" : "none" }}>
                                {todo.task}
                            </li>
                            <button onClick={() => { mark(todo) }}>
                                Done
                            </button>
                            <button onClick={() => { del(todo) }}>
                                Remove
                            </button>
                        </>
                    )
                )
            }
        </ul>
    </>
    )
}