import {Button} from "./Button.tsx";

type Props = {
  title: string
  tasks: TaskType[]
  date?: string
}

export type TaskType = {
  id: number | string
  title: string
  isDone: boolean
}

export const TodolistItem = ({title, tasks, date}: Props) => {
  return (
    <div>
      <h3>{title}</h3>
      <div>
        <input/>
        <button>+</button>
      </div>
      {tasks.length === 0 ? (
        <p>No tasks</p>
      ) : (
        <ul>
          {tasks.map((task: TaskType) => {
            return (
              <li>
                <input type="checkbox" key={task.id} readOnly id={task.id.toString()} checked={task.isDone}/> <span>{task.title}</span>
              </li>
            )
          })}
        </ul>
      )}
      <div>
        <Button title={'All'} />
        <Button title={'Active'} />
        <Button title={'Completed'} />
      </div>
      <div>{date}</div>
    </div>
  )
}
