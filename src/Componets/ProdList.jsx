import ProdItem from './ProdItem'
import useTaskStore from '../store/tasksStore'


export default function ProdList () {
    const loadTasks = useTaskStore((state) => state.tasks)
    const tasks = loadTasks.filter((t) => t.isInProd)

    return (
        <section>
            <h2 className="text-4xl font-bold text-center mt-5 mb-5">Production list</h2>
            <button className='bg-emerald-400 text-white h-8 w-24 rounded-lg mb-2 mx-6'>Add Task</button>
            <div>
               <h4 className="text-2xl text-center font-bold mb-5 bg-slate-100">List</h4>
               {tasks.map(task => <ProdItem task={task} />)}
            </div>

        </section>
    )
}