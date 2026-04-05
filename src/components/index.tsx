import React from 'react'

interface HelloProps {
  title: string
  render?: (count: number) => React.ReactNode
  onChange?: (count: number) => void
}

export const Hello = (props: HelloProps) => {
  const { title, render, onChange } = props
  const [count, setCount] = React.useState(0)
  const [info, setInfo] = React.useState({ age: 21 })

  const handleIncrement = () => {
    setCount(count + 1)
    onChange?.(count + 1)
    //错误写法：setInfo(info)
    //正确写法：新对象覆盖旧对象，React才能检测到变化
    setInfo({ ...info, age: info.age + 1 })
  }

  return (
    <div>
      {title}---{count}
      <button onClick={handleIncrement}>+</button>
      {render?.(count)}
      <p>Age: {info.age}</p>
    </div>
  )
}
