import React from 'react'
import { Link } from '@inertiajs/react'

export default function Paginate({links}) {
    console.log(links)
  return (
    <div>
        <div className='my-4 text-center'>
            {links.map(link => (
                    link.url ? (
                    <Link
                    key={link.label}
                    className={`p-2 ${link.active ? 'text-blue-400 border-b font-bold' : ''}`}
                    href={link.url}
                    dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ) : (
                    <span
                    key={link.label}
                    className="p-2 text-gray-400 cursor-not-allowed"
                    dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                )
            ))}
        </div>
    </div>
  )
}
