// app/page.tsx
import { getTasks, createTask, deleteTask } from './actions';

export default async function HomePage() {
  const tasks = await getTasks();

  return (
    <main className="max-w-2xl mx-auto p-8 font-sans">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Personal Command Center
      </h1>

      {/* ADD TASK FORM */}
      <form action={createTask} className="flex gap-2 mb-8">
        <input
          type="text"
          name="title"
          placeholder="Add a new task..."
          required
          className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Add Task
        </button>
      </form>

      {/* TASK LIST */}
      <div className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-700">Your Tasks</h2>

        {tasks.length === 0 ? (
          <p className="text-gray-500 italic">No tasks yet! Add one above.</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between p-4 bg-white shadow-sm border rounded-lg"
            >
              <span className="text-gray-800">{task.title}</span>

              {/* DELETE BUTTON */}
              <form action={deleteTask.bind(null, task.id)}>
                <button
                  type="submit"
                  className="text-red-500 hover:text-red-700 text-sm font-medium"
                >
                  Delete
                </button>
              </form>
            </div>
          ))
        )}
      </div>
    </main>
  );
}