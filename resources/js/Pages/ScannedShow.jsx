import React, { useEffect, useState } from 'react'
import DeviceDetails from '../Components/DeviceDetails';
import ErrorPage from '../Components/ErrorPage';
import DeviceDetailsEdit from '../Components/DeviceDetailsEdit';

export default function ScannedShow({details}) {

console.log(details)

  return (
    <div>
        <div className='flex justify-between flex-wrap'>
            <p><span className='font-bold'>Device Id:</span> {details.device_id}</p>
            <p><span className='font-bold'>udi:</span> {details.device_id}</p>
        </div>
        
        {/* {!error && !details && <div>Loading...</div>}
        {!!error && <ErrorPage error={error} />} */}
        {!!details && <DeviceDetailsEdit details={details} /> }
    </div>
  )
}
