

export default function AddTaskForm () {

    return (
        <div>
            <div className="h-full w-full absolute bg-slate-600 opacity-10 top-0">

            </div>
            <div className="bg-white absolute right-[50%] top-[50%] translate-x-[50%] -translate-y-[50%] p-8 rounded-xl">
                <h3 className="text-2xl font-bold text-center mb-4">Add task here</h3>
                <form action="" className="flex flex-col ">
                    <label htmlFor="taskName" className="font-bold mb-2">Enter task name</label>
                    <input type="text" name="taskName" className="px-3 h-8 mb-4 outline outline-1 outline-slate-400 rounded-lg" />
                    
                    <label htmlFor="company" className="font-bold mb-2">Enter company name</label>
                    <input type="text" name="company" className="h-8 mb-4 outline outline-1 outline-slate-400 rounded-lg" />
                    
                    <label htmlFor="date" className="font-bold mb-2">Enter completion date</label>
                    <input type="text" name="date" className="h-8 mb-6 outline outline-1 outline-slate-400 rounded-lg" />
                    
                    <button type="submit" className="bg-emerald-400 text-white font-bold h-8 rounded-lg ">Submit</button>
                </form>
            </div>

        </div>
    )
}