import { create } from "zustand";

const tasksArray = [
    {
    id: 1,
    taskName: "H&S Signage",
    company: "Civco",
    date: "10/12/2025",
    isInProofing: true,
    isInProd: false,
    isInInvoicing: false,
    },
    {
    id: 2,
    taskName: "Shop Signage",
    company: "Grahams",
    date: "12/12/2025",
    isInProofing: true,
    isInProd: false,
    isInInvoicing: false,
    },
    {
    id: 3,
    taskName: "Vinyl Manifestion",
    company: "P&K",
    date: "9/12/2025",
    isInProofing: true,
    isInProd: false,
    isInInvoicing: false,
    },
    {
    id: 4,
    taskName: "Vinyl Manifestion",
    company: "P&K",
    date: "9/12/2025",
    isInProofing: false,
    isInProd: true,
    isInInvoicing: false,
    },
    {
    id: 5,
    taskName: "Vinyl Manifestion",
    company: "P&K",
    date: "9/12/2025",
    isInProofing: false,
    isInProd: false,
    isInInvoicing: true,
    },
];

const useTaskStore = create((set) => ({
    tasks: tasksArray,

    setTasks: (tasks) => set({ tasks }),

    addToProd: (id) =>
        set((state) => ({
            tasks: state.tasks.map((t) => t.id === id ?
            {
                ...t,
                isInProofing:false,
                isInProd: true,
                isInInvoicing: false,
            }: t)
        })),
    
        addToInvoice: (id) =>
        set((state) => ({
            tasks: state.tasks.map((t) => t.id === id ?
            {
                ...t,
                isInProofing:false,
                isInProd: false,
                isInInvoicing: true,
            }: t)
        }))
    
}));

export default useTaskStore;