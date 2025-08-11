import React, { useState } from 'react'
import Cards from '../Components/Cards'
import { usePage } from '@inertiajs/react';
import ErrorPage from '../Components/ErrorPage';

export default function Home({posts}) {
  console.log(posts)
  console.log(usePage().props.flash.message)
  const flash = usePage().props.flash

  const [flashMsg, setFlashMsg] = useState(flash.message)
  const [flashError, setFlashError] = useState(flash.error)

  console.log(flashMsg)
  console.log(flashError)
  setTimeout(()=>{
    setFlashMsg(null)
    setFlashError(null)
  },4000)

  console.log()

  return (
    <div>
        {/* <h1>Home</h1> */}
        {flashMsg && <div className='p-4 text-center bg-blue-400 text-white'>{flashMsg}</div>}
        {flashError && <div className='p-4 text-center bg-red-400 text-white'>{flashError}</div>}

        <div>
          {posts.data.length == 0? <ErrorPage error={{title: 'Empty', msg: 'Can not find anything saved!'}} />
          :
          <Cards posts={posts} />
          }

          
        </div>
    </div>
  )
}
