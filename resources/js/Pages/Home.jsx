import React from 'react'
import Cards from '../Components/Cards'

export default function Home({posts}) {
  console.log(posts)
  return (
    <div>
        <h1>Home</h1>
        <div>
          <Cards posts={posts} />
        </div>
    </div>
  )
}
