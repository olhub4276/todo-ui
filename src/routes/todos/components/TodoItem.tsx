import { Trash2 } from "lucide-react";
import type { Todo } from "../../../types/todo"

interface TodoItemProps{
    todo: Todo,
    onCompletedChange: (id:number, completed:boolean) => void,
    removeTodo: (id: number) => void
}

export default function TodoItem({ todo, onCompletedChange, removeTodo}: TodoItemProps) {

    return (
        <div key={todo.id}>
            <label className="flex items-center gap-2 border rounded-md p-2
             border-gray-400 bg-white hover:bg-slate-50 transition-colors">
                <input 
                type="checkbox"
                checked={todo.completed}
                onChange={(e) => onCompletedChange(todo.id, e.target.checked)}
                className="scale-125"/>
                <span className={todo.completed ? "line-through text-gray-400" : ""}>
                    {todo.title}
                </span>
                <button
                onClick={(e) => { 
                    e.stopPropagation(); 
                    removeTodo(todo.id);
                }}
                className="ml-auto text-gray-400 p-2 rounded-md 
                hover:bg-gray-200 transition-colors">
                    <Trash2 size={20} className="text-gray-500" />
                </button>
            </label>
        </div>
    );
}