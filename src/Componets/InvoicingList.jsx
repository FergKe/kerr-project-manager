import InvoicingItem from './InvoicingItem'
import useTaskStore from '../store/tasksStore'

export default function InvoicingList () {
    const loadTasks = useTaskStore((state) => state.tasks)
    const tasks = loadTasks.filter((t) => t.isInInvoicing)

    return (
        <section>
            <h2 className="text-4xl font-bold text-center mt-5 mb-5">Invoicing list</h2>
            <div>
                <button className='bg-emerald-400 text-white h-8 w-24 rounded-lg mb-2 mx-6'>Add Task</button>
                <h4 className="text-2xl text-center font-bold mb-5 bg-slate-100">List</h4>
                {tasks.map(task => <InvoicingItem task={task} />)}
            </div>

        </section>
    )
};