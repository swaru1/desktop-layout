import React, { useContext } from 'react'
import { MyContext } from '../context/MyContext'

const Taskbar = () => {

    const {setBin, setChrome, setExplorer} = useContext(MyContext)

  return (
    <div className='bg-neutral-500 flex justify-center items-center gap-6 *:hover:scale-110 p-1'>
      <img onClick={()=> setBin((prev)=> !prev)} className='w-10 h-10 p-1' src="https://pngimg.com/uploads/recycle_bin/recycle_bin_PNG42.png" alt="" />
      <img onClick={()=> setChrome((prev)=> !prev)} className='w-10 h-10 p-1' src="https://www.shareicon.net/data/512x512/2016/09/23/833703_browser_512x512.png" alt="" />
      <img onClick={()=> setExplorer((prev)=> !prev)} className='w-12 h-12 p-1' src="https://winaero.com/blog/wp-content/uploads/2018/12/file-explorer-folder-libraries-icon-18298.png" alt="" />
    </div>
  )
}

export default Taskbar
