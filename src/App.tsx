//import React from 'react'
import './App.css'
import { Hello } from './components/index.tsx'

function App() {
  return (
    <>
      <Hello
        title="hello world"
        render={(count: number) => <div>你好{count}</div>}
        onChange={(count) => console.log(count)}
      />
      <Hello
        title="hello world"
        render={(count: number) => <div>你好{count}</div>}
        onChange={(count) => console.log(count)}
      />
    </>
  )
}

export default App
