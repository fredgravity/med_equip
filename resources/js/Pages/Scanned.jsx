import React, { useEffect, useState } from 'react'
import DeviceDetails from '../Components/DeviceDetails';
import ErrorPage from '../Components/ErrorPage';

export default function Scanned({device_id}) {

    function getLastTenDigits(number) {
        // Convert the number to a string
        const numString = String(number);

        // Get the last 10 characters (digits)
        // const lastTenDigitsString = numString.slice(-10);
        const digitsString = numString.substring(3,17);

        // Convert back to a number (optional, depending on your needs)
        const digitsNumber = Number(digitsString);

        return digitsNumber;
    }

    const [details, setDetails] = useState(null);
    const [error, setError] = useState(null);

    useEffect(()=>{
        async function name(params) {
            let getData = await fetch(`https://accessgudid.nlm.nih.gov/api/v3/devices/lookup.json?udi=${getLastTenDigits(device_id)}`)
            try{
                if(getData.ok){
                    const data = await getData.json();
                    console.log('Device Data:', data);
                    setDetails(data)
                }else{
                    let getData2 = await fetch(`https://accessgudid.nlm.nih.gov/api/v3/devices/lookup.json?di=${device_id}`)
                    console.log(getData2)
                    const data2 = await getData2.json();
                    console.log('Device Data:', {...data2, ...{'di': device_id}});
                    if(getData2.statusText == 'Not Found'){
                        console.log(error)
                        setError({ title: 'Product Not Found' , msg:'Sorry, we couldn’t find the product you’re looking for.'})
                        return
                    }else{
                        setDetails( {...data2, ...{'di': device_id}})
                    }
                    
                }
console.log(error)
            }catch(error){
                console.log(error)
                setError({title: 'Technical Error', msg: 'Oops! something went wrong, please try again later '})
            }
console.log(error)
            if(!error){
                if(getData.statusText == 'Bad Request'){
                    setError({ title: 'Bad Request',msg:'Oops! something went wrong, please try again later'})
                }
            }

            console.log(getData)
        }
        name()
    }, [])

  return (
    <div>
        <div className='flex justify-between flex-wrap'>
            <p><span className='font-bold'>Device Id:</span> {device_id}</p>
            <p><span className='font-bold'>udi:</span> {getLastTenDigits(device_id)}</p>
        </div>
        
        {!error && !details && <div>Loading...</div>}
        {!!error && <ErrorPage error={error} />}
        {!!details && !error && <DeviceDetails details={details} /> }
    </div>
  )
}
