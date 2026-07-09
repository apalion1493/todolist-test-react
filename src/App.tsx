import './App.css'
import {TaskType, TodolistItem} from "./TodolistItem.tsx";

export const App = () => {

  const task1:TaskType[] = [
    {
      id: '1',
      title: 'title1',
      isDone: false,
    },
    {
      id: '2',
      title: 'title2',
      isDone: true,
    },
    {
      id: '3',
      title: 'title3',
      isDone: true,
    },
    {
      id: '4',
      title: 'title4',
      isDone: false,
    },
    {
      id: '5',
      title: 'title5',
      isDone: true,
    }
  ]

  return (
    <div className="app">
      <TodolistItem title={"Name 1"} tasks={task1} />
    </div>
  )
}

export default App
