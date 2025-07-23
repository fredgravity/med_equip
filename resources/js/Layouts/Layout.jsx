import { Link } from '@inertiajs/react'
import React from 'react'
import ScanModal from '../Components/ScanModal'
import BarCodeModal from '../Components/BarCodeModal'

export default function Layout({children}) {
  return (
    <div>
        <header className="text-gray-600 body-font">
            <div className="container mx-auto flex gap-2 flex-wrap p-5 flex-col md:flex-row items-center">
                <div className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0">
                    <img src="/afya-logo-2025.png" alt="afya" className=' w-30 h-10' />
                </div>
                <nav className="md:mr-auto md:ml-4 md:py-1 md:pl-4 md:border-l md:border-gray-400	flex flex-wrap items-center text-base justify-center">
                <Link className='text-[#E77204]' href="/">Home</Link> 
                {/* <Link className='text-blue-400' href="/posts/create">Create</Link> */}
                </nav>
                
                <ScanModal />
                <BarCodeModal />

            </div>
            </header>
        {/* <header>
            <nav className='flex justify-center gap-2'>
                <Link className='text-blue-400' href="/">Home</Link> |
                <Link className='text-blue-400' href="/posts/create">Create</Link>
            </nav>
        </header> */}

        <main className='container mx-auto p-[1rem]'>
            {children}
        </main>
    </div>
  )
}