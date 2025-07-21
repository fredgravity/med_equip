import { Link } from '@inertiajs/react'
import React from 'react'
import Paginate from './Paginate'

export default function Cards({posts}) {

    console.log(posts)

  return (
    <div>
        <section className="text-gray-600 body-font">
            <div className="container px-5 py-2 mx-auto">
                <div className="flex flex-col text-center w-full mb-6">
                    <h1 className="sm:text-3xl text-2xl font-medium title-font mb-4 text-gray-900">Equipments</h1>
                    <p className="lg:w-2/3 mx-auto leading-relaxed text-base">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolor iure sit voluptatem</p>
                    <div className='my-3'>#add search here#</div>
                </div>
                <div className="flex flex-wrap -m-2">

                    {posts.data.map(post => (
                        <div key={post.id} className="p-2 lg:w-1/3 md:w-1/2 w-full ">
                            <div className="h-full flex items-center border-gray-200 border shadow-md hover:shadow-2xs p-4 rounded-lg">
                            {/* <img alt="team" className="w-16 h-16 bg-gray-100 object-cover object-center flex-shrink-0 rounded-full mr-4" src="https://dummyimage.com/80x80"> */}
                            <div className="flex-grow">
                                <h2 className="text-gray-900 title-font font-medium">{post.name}</h2>
                                <p className="text-gray-500">{post.device_id}</p>
                                <p className="text-slate-300 mt-2 text-xs">{new Date(post.created_at).toLocaleString()}</p>
                            </div>
                            <Link href="/" className="text-slate-400 hover:text-blue-400 hover:border-b text-xs">More</Link>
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
