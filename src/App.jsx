import React, { useContext } from 'react'
import Taskbar from './components/Taskbar'
import Bin from './windows/Bin'
import Chrome from './Windows/Chrome'
import Explorer from './windows/Explorer'
import { MyContext } from './context/MyContext'

const App = () => {

    const {bin , chrome, explorer} = useContext(MyContext)

  return (
    <div className='h-screen flex flex-col bg-[url("https://images.hdqwalls.com/wallpapers/windows-10-dark-logo-4k-m0.jpg")] bg-cover bg-center'>
      <div className='h-[95%] bg-transparent justify-center items-center relative'>
        {bin? <Bin/> : null}
        {chrome? <Chrome/> : null}
        {explorer? <Explorer/> : null}
      </div>
      <Taskbar/>
    </div>
  )
}

export default App
