import { Link, useForm } from '@inertiajs/react'
import React, { useState } from 'react'
import Paginate from './Paginate'



export default function Cards({posts}) {
   
    console.log(posts)

    const [searhTerm, setSearchTerm] = useState('')

    const {get, data, setData, processing, errors} = useForm({
        device_id: searhTerm
    })


    function submit (e) {
        e.preventDefault()
        if(!/^\s*$/.test(searhTerm.trim())){
            get(`/posts/search/${searhTerm.trim()}`)
        }
        
    }

  return (
    <div>
        <section className="text-gray-600 body-font">
            <div className="container px-5 py-2 mx-auto">
                <div className="flex flex-col text-center w-full mb-6">
                    <h1 className="sm:text-3xl text-2xl font-medium title-font mb-4 text-gray-900">Equipments</h1>
                    <p className="lg:w-2/3 mx-auto leading-relaxed text-base">Welcome to Afya Foundation Medical Equipment platform. Identify your medical equiptment now!</p>
                    <div className='my-3'>

                    <form onSubmit={submit} className="max-w-md mx-auto">   
                        <label htmlFor="default-search" className="mb-2 text-sm font-medium text-gray-300 sr-only dark:text-white">Search</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                                <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                                </svg>
                            </div>
                            <input type="search" value={searhTerm} onChange={(e)=>setSearchTerm(e.target.value)} id="default-search" className="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500  dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Search Device id..." required />
                            <button type="submit" className="text-white absolute end-2.5 hover:cursor-pointer bottom-2.5 bg-[#E77204] hover:bg-[#E77204] focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 dark:bg-[#E77204] dark:hover:bg-[#E77204] dark:focus:ring-blue-800">Search</button>
                        </div>
                    </form>                      
                        
                    </div>
                </div>
                <div className="flex flex-wrap -m-2">

                    {posts.data.map(post => (
                        <div key={post.id} className="p-2 lg:w-1/4 md:w-1/2 w-full ">
                            <div className="h-full flex items-center border-gray-200 border shadow-md hover:shadow-2xs p-4 rounded-lg">
                            {/* <img alt="team" className="w-16 h-16 bg-gray-100 object-cover object-center flex-shrink-0 rounded-full mr-4" src="https://dummyimage.com/80x80"> */}
                            <div className="flex-grow w-[80%]">
                                <h2 className="text-gray-900 title-font truncate w-2/3 font-medium">{post.name}</h2>
                                <p className="text-gray-500 truncate w-2/3">{post.device_id}</p>
                                <p className="text-slate-300 mt-2 text-xs">{new Date(post.created_at).toLocaleString()}</p>
                            </div>
                            <Link href={`/posts/${post.id}`} className="text-slate-400 hover:text-[#E77204] hover:border-b text-xs">More...</Link>
                            </div>
                        </div>

                    ))}

                    

                </div>
            </div>

            <Paginate links={posts.links} />

        </section>
    </div>
  )
}
