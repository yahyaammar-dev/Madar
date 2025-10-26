import Image from "next/image";

export default function Home() {

  const habits = [
    {
      id: 1,
      name: "Work",
      description: "4 tasks of shiekh with each of your own in between",
      completed: false,
    },
    {
      id: 2,
      name: "Health/Looks",
      description: "One hour dedicated to your health and looks",
      completed: false,
    },
    {
      id: 3,
      name: "Mamlat",
      description: "Visit your house and send video to rizwan",
      completed: false,
    }
  ]

  return (
    <div className="container mx-auto my-[2rem] py-[2rem]">
      <h1 className="text-4xl font-bold text-primary mb-[2rem]">Habits</h1>
      <ul className="flex flex-wrap justify-between items-center gap-[2rem]">
        {habits.map((habit) => (
          <div className="card bg-base-100 w-96 shadow-sm">
          <figure>
            <img
              src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
              alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">{habit.name}</h2>
            <p>{habit.description}</p>
            <div className="card-actions justify-end">
              <button className="btn btn-primary">Complete</button>
            </div>
          </div>
        </div>
        ))}
      </ul>
    </div>
  );
}
