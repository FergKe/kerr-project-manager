export default function InvoiceItem ({ task }) {


    return (
        <div>
            <div className="flex justify-between items-center px-8 mb-3">
                <div>
                    <h5>{task.taskName}</h5>
                    <p>{task.company}</p>
                    <p>{task.date}</p>
                </div>
                <button className="bg-emerald-400 h-8 w-28 rounded-lg text-white">Remove</button>
            </div>
            <div className="mb-2">
                <hr />
            </div>
        </div>
    )
}