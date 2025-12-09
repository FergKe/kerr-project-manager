import useTaskStore from "../store/tasksStore"

export default function ProofingItem ({ task, }) {
    const {addToProd} = useTaskStore();
    return (
        <div>
            <div className="flex justify-between items-center px-8 mb-3">
                <div key={task.id}>
                    <h5>{task.taskName}</h5>
                    <p>{task.company}</p>
                    <p>{task.date}</p>
                </div>
                <button onClick={() => addToProd(task.id)} className="bg-emerald-400 h-8 w-28 rounded-lg text-white">Send to prod</button>

            </div>
            <div className="mb-2">
                <hr />
            </div>
        </div>
    )
}