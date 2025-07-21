import React, { useEffect, useState } from 'react';
import BarcodeScannerComponent from "react-qr-barcode-scanner";
import { Head, Link, useForm, usePage } from '@inertiajs/react'


export default function ScanModal() {
 const [isOpen, setIsOpen] = useState(false);

 const [stopStream, setStopStream] = useState(false)

 const { get, errors } = useForm({});

 const openModal = () => {
     setIsOpen(true);
     setScannedResult(null)
 } 

 const closeModal = () => {
    setIsOpen(false);
  } 

  const dismissQrReader = () => {
    // Stop the QR Reader stream (fixes issue where the browser freezes when closing the modal) and then dismiss the modal one tick later
    setStopStream(true)
    setTimeout(() => closeModal(), 0)
 }

  const [scannedResult, setScannedResult] = useState(null);
  const [torchOn, setTorchOn] = React.useState(false);
  const [facingMode, setSetFacingMode] = React.useState('environment');


  useEffect(()=>{

    if(!!scannedResult){
    // go to edit page
    closeModal()
    get(`/posts/scanned/${scannedResult}`)
  }
    
  }, [scannedResult])


  return (
    <div className="">
      
        <button onClick={openModal} className="inline-flex items-center hover:cursor-pointer gap-2 bg-gray-100 border-0 py-1 px-3 focus:outline-none hover:bg-gray-200 rounded text-base mt-4 md:mt-0">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 6.75h.75v.75h-.75v-.75ZM6.75 16.5h.75v.75h-.75v-.75ZM16.5 6.75h.75v.75h-.75v-.75ZM13.5 13.5h.75v.75h-.75v-.75ZM13.5 19.5h.75v.75h-.75v-.75ZM19.5 13.5h.75v.75h-.75v-.75ZM19.5 19.5h.75v.75h-.75v-.75ZM16.5 16.5h.75v.75h-.75v-.75Z" />
            </svg>
            QR CODE
        </button>
      

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-500 bg-opacity-50">
          <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">QR Code Scanner</h2>
            
            <div className="mb-4">
                <p>Equipment Code - {scannedResult}</p>
            </div>

            <BarcodeScannerComponent
                width={500}
                height={500}
                torch={torchOn}
                stopStream={stopStream}
                facingMode={facingMode}
                onUpdate={(err, result) => {
                if (result) setScannedResult(result.text);
                else setScannedResult(null);
                }}
            />

            <div className='flex justify-between'>

                <div>
                    <button className='py-2 mt-2 hover:cursor-pointer' onClick={() => setTorchOn(!torchOn)}>
                        Switch Torch <span className='bg-amber-300 text-white p-2 rounded-full'>{torchOn ? "Off" : "On"}</span>
                    </button>
                </div>
                
                <div>
                    <button className='py-2 mt-2 hover:cursor-pointer' onClick={() => setSetFacingMode((mode)=>{
                        console.log(mode)
                        if (mode == 'user'){
                            return 'envronment'
                        }
                        return 'user'
                    })}>
                        <span className='bg-gray-300 hover:bg-gray-400 rounded-xl text-white p-2'>{facingMode}</span> - Mode
                    </button>
                </div>

            </div>
            
                


            <button
              onClick={dismissQrReader}
              className="px-4 mt-4 py-2 float-right hover:cursor-pointer bg-red-500 text-white rounded hover:bg-red-600"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
