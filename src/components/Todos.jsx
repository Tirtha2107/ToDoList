// Import necessary hooks and functions from React and Redux
import { useDispatch, useSelector } from "react-redux";
import { deleteTodo, updateTodo } from "../features/todoSlice.js";
import { useState } from "react";

function Todos() {
    // Access todos state from Redux store
    const todos = useSelector((state) => state.todo.todos);

    // Get dispatch function to call Redux actions
    const dispatch = useDispatch();

    // Local state to track which todo is being edited
    const [editingId, setEditingId] = useState(null);

    // Local state to store updated text while editing
    const [newText, setNewText] = useState("");

    // Function to handle updating a todo
    const handleUpdate = (id) => {
        if (newText.trim() !== "") {
            // Dispatch updateTodo action with id and new text
            dispatch(updateTodo({ id, text: newText }));

            // Reset editing state after update
            setEditingId(null);
            setNewText("");
        }
    };

    return (
        <div className="flex justify-center mt-6">
            <ul className="space-y-3">
                {/* Loop through todos and render each todo item */}
                {todos.map((todo) => (
                    <li
                        key={todo.id}
                        className="flex justify-between items-center border rounded-lg p-5 shadow-sm text-3xl w-200 bg-white"
                    >
                        {/* If todo is being edited, show input box; else show text */}
                        {editingId === todo.id ? (
                            <input
                                type="text"
                                value={newText}
                                onChange={(e) => setNewText(e.target.value)}
                                className="border p-2 rounded-lg text-lg"
                            />
                        ) : (
                            <span>{todo.text}</span>
                        )}

                        <div className="space-x-3">
                            {/* Show Save button if editing, else show Edit button */}
                            {editingId === todo.id ? (
                                <button
                                    onClick={() => handleUpdate(todo.id)}
                                    className="text-green-500 hover:text-green-700 font-medium"
                                >
                                    Save
                                </button>
                            ) : (
                                <button
                                    onClick={() => {
                                        // Enable editing mode and preload text
                                        setEditingId(todo.id);
                                        setNewText(todo.text);
                                    }}
                                    className="text-blue-500 hover:text-blue-700 font-medium"
                                >
                                    Edit
                                </button>
                            )}

                            {/* Delete button to remove todo */}
                            <button
                                onClick={() => dispatch(deleteTodo(todo.id))}
                                className="text-red-500 hover:text-red-700 font-medium"
                            >
                                Delete
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Todos;
