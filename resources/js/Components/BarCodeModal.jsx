import React, { useState, useRef, useEffect } from 'react';
// import Webcam from 'react-webcam';
// import { BrowserMultiFormatReader, DecodeHintType } from '@zxing/library';
import { BrowserMultiFormatReader, DecodeHintType, NotFoundException  } from '@zxing/library';
import { Head, Link, useForm, usePage } from '@inertiajs/react'

export default function BarCodeModal() {
  const [isOpen, setIsOpen] = useState(false);

  const { get, errors } = useForm({});

 const openModal = () => setIsOpen(true);
 const closeModal = () => {
    setIsOpen(false);
 } 

const codeReader = useRef(new BrowserMultiFormatReader());

const [videoDevices, setVideoDevices] = useState([]);
const [selectedDeviceId, setSelectedDeviceId] = useState(null);
const [scannedResult, setScannedResult] = useState(null);

useEffect(() => {
  const getVideoDevices = async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoInputs = devices.filter(device => device.kind === 'videoinput');
      setVideoDevices(videoInputs);
      if (videoInputs.length > 0) {
        setSelectedDeviceId(videoInputs[0].deviceId);
      }
    } catch (err) {
      console.error('Error fetching video devices:', err);
    }
  };

  getVideoDevices();

  return () => codeReader.current.reset();
}, []);


useEffect(() => {
  if (!selectedDeviceId || !isOpen) return;

  codeReader.current.reset();

  const hints = new Map();
  hints.set(DecodeHintType.POSSIBLE_FORMATS, [
    'BarcodeFormat.CODE_128',
    'BarcodeFormat.EAN_13',
    'BarcodeFormat.UPC_A',
  ]);

  codeReader.current.decodeFromVideoDevice(
    selectedDeviceId,
    // webcamRef.current.video,
    'video',
    (result, err) => {
      if (result) {
        setScannedResult(result.getText());
        codeReader.current.reset(); // Stop scanning
      }
      if (err && !(err instanceof NotFoundException)) {
        console.error(err);
      }
    },
    hints
  );

  setScannedResult(null)
  return () => codeReader.current.reset();
}, [selectedDeviceId, isOpen]);


useEffect(()=>{
  console.log(scannedResult)

  if(!!scannedResult){
    // go to edit page
    closeModal()
    get(`/posts/scanned/${scannedResult}`)
  }

}, [scannedResult])


  // const webcamRef = useRef(null);
  //     
  //     const codeReader = useRef(new BrowserMultiFormatReader());

  //     useEffect(() => {

  //        if (!isOpen) return;

  //       const hints = new Map();
  //       hints.set(DecodeHintType.POSSIBLE_FORMATS, [
  //         // Add desired linear barcode formats here, e.g.,
  //         'BarcodeFormat.CODE_128', 'BarcodeFormat.EAN_13', 'BarcodeFormat.UPC_A'
  //       ]);

  //       const startScanning = async () => {
  //         try {
  //           const reader = codeReader.current;
  //           const videoInputDevices = await reader.listVideoInputDevices();
  //           if (videoInputDevices.length > 0) {
  //             // const selectedDeviceId = videoInputDevices[0].deviceId; // Or allow user to select
  //             codeReader.current.decodeFromVideoDevice(selectedDeviceId, webcamRef.current.video, (result, err) => {
  //               if (result) {
  //                 setScannedResult(result.getText());
  //                 codeReader.current.reset(); // Stop scanning after first successful scan
  //               }
  //               if (err && !(err instanceof NotFoundException)) {
  //                 console.error(err);
  //               }
  //             }, hints);
  //           }
  //         } catch (error) {
  //           console.error('Error accessing camera:', error);
  //         }
  //       };

  //       startScanning();

  //       return () => {
  //         codeReader.current.reset(); // Cleanup on component unmount
  //       };
  // }, []);


  
  return (
    <div className="">
      
        <button onClick={openModal} className="inline-flex items-center hover:cursor-pointer gap-2 bg-gray-100 border-0 py-1 px-3 focus:outline-none hover:bg-gray-200 rounded text-base mt-4 md:mt-0">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
            </svg>

            BAR CODE
        </button>
      

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-500 bg-opacity-50">
          <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Bar Code Scanner</h2>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Select Camera:</label>
              <select
                value={selectedDeviceId || ''}
                onChange={(e) => setSelectedDeviceId(e.target.value)}
                className="w-full border p-2 rounded"
              >
                {videoDevices.map((device, index) => (
                  <option key={index} value={device.deviceId}>
                    {device.label || `Camera ${index + 1}`}
                  </option>
                ))}
              </select>
            </div>

            
                        
            {/* <div>
              <Webcam
                audio={false}
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                width={640}
                height={480}
              />
            </div> */}

            <video id="video" width="640" height="480"></video>

            {<p>Scanned: {scannedResult}</p>}

            <button
              onClick={closeModal}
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
