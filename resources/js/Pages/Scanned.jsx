import React, { useEffect } from 'react'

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

    useEffect(()=>{
        async function name(params) {
            let getData = await fetch(`https://accessgudid.nlm.nih.gov/api/v3/devices/lookup.json?udi=${getLastTenDigits(device_id)}`)
            
            if(getData.ok){
                const data = await getData.json();
                console.log('Device Data:', data);
            }
            console.log(getData)
        }
        name()
    }, [])

  return (
    <div>
        <p>Scanned {device_id}</p>
        <p>Cleaned id: {getLastTenDigits(device_id)}</p>
    </div>
  )
}
