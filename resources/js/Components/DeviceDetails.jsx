import { Head, useForm, usePage } from '@inertiajs/react'
import React, { useState, useEffect } from 'react'

export default function DeviceDetails({details}) {
    console.log(details)

    console.log(usePage())

    const [saveCode, setSaveCode] = useState('')


    const { data, setData, post, processing, errors, setError } = useForm({
        name: details.gudid.device.brandName,
        device_id: details.udi? details.udi.udi: details?.di,
        details: details,
        save_code: saveCode
    })

    useEffect(()=>{

      console.log(saveCode)
      console.log(data)
      setData({...data, save_code: saveCode})

    }, [saveCode])

    console.log(saveCode)
    console.log(errors)
    console.log(data)
    

    function submit (){
        if(!!saveCode){
          post('/posts');
        }
    }


  return (
    <div>
        <section className="text-gray-600 body-font">
          <div className="container px-5 py-24 mx-auto">
    <div className="flex items-center lg:w-4/5 mx-auto border-b pb-10 mb-10 border-gray-200 sm:flex-row flex-col">
      <div className="sm:w-32 sm:h-32 h-20 w-20 sm:mr-10 inline-flex items-center justify-center rounded-full bg-indigo-100 text-[#E77204] flex-shrink-0">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="sm:w-16 sm:h-16 w-10 h-10">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 3.75V16.5L12 14.25 7.5 16.5V3.75m9 0H18A2.25 2.25 0 0 1 20.25 6v12A2.25 2.25 0 0 1 18 20.25H6A2.25 2.25 0 0 1 3.75 18V6A2.25 2.25 0 0 1 6 3.75h1.5m9 0h-9" />
        </svg>

      </div>
      <div className="flex-grow sm:text-left text-center mt-6 sm:mt-0">
        <h2 className="text-gray-900 text-lg title-font font-medium mb-2">Main Details</h2>
        <div className="leading-relaxed text-base">
            <div>
                <div className='font-semibold text-[#E77204]'>Brand Name: <span className='text-slate-700'> {details.gudid.device.brandName}</span></div>
                <div className='font-semibold text-[#E77204]'>Device Description: <span className='text-slate-700'>{details.gudid.device.deviceDescription} </span></div>
                <div className='font-semibold text-[#E77204]'>Company Name: <span className='text-slate-700'> {details.gudid.device.companyName} </span></div>
                <div className='font-semibold text-[#E77204]'>Commercial Distribution: <span className='text-slate-700'>{details.gudid.device.deviceCommDistributionStatus} </span></div>
                <div className='font-semibold text-[#E77204]'>Device Sizes: <span className='text-slate-700'> {details.gudid.device.deviceSizes?.deviceSize.map((d, index)=>(
                <ul key={index}>
                    {d.sizeType} {d.size.value} {d.size.unit}
                </ul>
                ))} </span></div>
                <div className='font-semibold text-[#E77204]'>Version or Model: <span className='text-slate-700'>{details.gudid.device.versionModelNumber} </span></div>
                <div className='font-semibold text-[#E77204]'>Catalog Number: <span className='text-slate-700'>{details.gudid.device.catalogNumber} </span></div>
                <div className='font-semibold text-[#E77204]'>Expiration Date: <span className='text-slate-700'>{details.udi?.expirationDate} </span></div>
                
            </div>
        </div>
        {/* <a className="mt-3 text-[#E77204] inline-flex items-center">Learn More
          <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-4 h-4 ml-2" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7"></path>
          </svg>
        </a> */}
      </div>
    </div>
    <div className="flex items-center lg:w-4/5 mx-auto border-b pb-10 mb-10 border-gray-200 sm:flex-row flex-col">
        <div className="sm:w-32 sm:h-32 h-20 w-20 sm:mr-10 inline-flex items-center justify-center rounded-full bg-indigo-100 text-[#E77204] flex-shrink-0">
        <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="sm:w-16 sm:h-16 w-10 h-10" viewBox="0 0 24 24">
          <circle cx="6" cy="6" r="3"></circle>
          <circle cx="6" cy="18" r="3"></circle>
          <path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"></path>
        </svg>
      </div>
      <div className="flex-grow sm:text-left text-center mt-6 sm:mt-0">
        <h2 className="text-gray-900 text-lg title-font font-medium mb-2">Other Details</h2>
        <div className="leading-relaxed text-base">
            <div className='font-semibold text-[#E77204]'>GMDN Terms: <span className='text-slate-700'>{details.gudid.device.gmdnTerms?.gmdn?.[0].gmdnPTName} </span></div>
            <div className='font-semibold text-[#E77204]'>GMDN Definition: <span className='text-slate-700'>{details.gudid.device.gmdnTerms?.gmdn?.[0].gmdnPTDefinition} </span></div>
            
        </div>
        {/* <a className="mt-3 text-[#E77204] inline-flex items-center">Learn More
          <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-4 h-4 ml-2" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7"></path>
          </svg>
        </a> */}
      </div>
      
    </div>
    <div className="flex items-center lg:w-4/5 mx-auto sm:flex-row flex-col">
      <div className="sm:w-32 sm:h-32 h-20 w-20 sm:mr-10 inline-flex items-center justify-center rounded-full bg-indigo-100 text-[#E77204] flex-shrink-0">
        <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="sm:w-16 sm:h-16 w-10 h-10" viewBox="0 0 24 24">
          <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"></path>
          <circle cx="12" cy="7" r="4"></circle>
        </svg>
      </div>
      <div className="flex-grow sm:text-left text-center mt-6 sm:mt-0">
        <h2 className="text-gray-900 text-lg title-font font-medium mb-2">Supplement</h2>
        <div className="leading-relaxed text-base">
        <div>
            <div className='font-semibold text-[#E77204]'>Version Date: <span className='text-slate-700'>{new Date(details.gudid.device.publicVersionDate).toLocaleDateString()} </span></div>
            <div className='font-semibold text-[#E77204]'>Version Status: <span className='text-slate-700'>{details.gudid.device.publicVersionStatus} </span></div>
            <div className='font-semibold text-[#E77204]'>Version Number: <span className='text-slate-700'>{details.gudid.device.publicVersionNumber} </span></div>
            <div className='font-semibold text-[#E77204]'>Record Status: <span className='text-slate-700'>{details.gudid.device.deviceRecordStatus} </span></div>
            <div className='font-semibold text-[#E77204]'>Publish Date: <span className='text-slate-700'>{new Date(details.gudid.device.devicePublishDate).toLocaleDateString()} </span></div>
            <div className='font-semibold text-[#E77204]'>Contact Phone: <span className='text-slate-700'>{details.gudid.device.contacts?.customerContact?.[0].phone} </span></div>
            <div className='font-semibold text-[#E77204]'>Contact Email: <span className='text-slate-700'>{details.gudid.device.contacts?.customerContact?.[0].email} </span></div>
        </div>
        </div>
        {/* <a className="mt-3 text-[#E77204] inline-flex items-center">Learn More
          <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-4 h-4 ml-2" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7"></path>
          </svg>
        </a> */}
      </div>
    </div>
    
      
    <div className='mx-auto w-full text-center'>
      <input className='bg-amber-200 mt-20 border-0 p-2 rounded-md' type="text" value={saveCode} onChange={(e)=>setSaveCode(e.target.value)} placeholder='Please Enter Code Here to Save'/>
      <div className='text-xs text-red-600'>{errors.save_code}</div>
    </div>
    <button onClick={submit} className="flex mx-auto mt-2 text-white bg-blue-500 border-0 py-2 px-8 focus:outline-none hover:cursor-pointer hover:bg-[#E77204] rounded text-lg">
        Save
    </button>
          </div>
        </section>
    </div>
  )
}
