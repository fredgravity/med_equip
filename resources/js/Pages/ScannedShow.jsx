import React, { useEffect, useState } from 'react'
import DeviceDetailsEdit from '../Components/DeviceDetailsEdit';
import ExportExcel from '../Components/ExportExcel';

export default function ScannedShow({details}) {

console.log(details)

const [exportData, setExportData] = useState(null);

useEffect(()=>{
  // Run your mapping logic immediately here
    console.log(details)
      const expData = [details]?.map(data => ({
        "Brand Name": data?.details.gudid?.device?.brandName ?? "N/A",
        "Device Description": data?.details.gudid.device?.deviceDescription?? "N/A",
        "Company Name": data?.details.gudid.device?.companyName?? "N/A",
        "Commercial Distribution": data?.details.gudid.device?.deviceCommDistributionStatus?? "N/A",
        "Device Sizes": data?.details.gudid.device?.deviceSizes?.deviceSize.map(
            (d) =>
              `${d.sizeType ?? ""} ${d.size?.value ?? ""} ${d.size?.unit ?? ""}`.trim()
            )
          .join(", ")?? "N/A",
        "Version or Model": data?.details.gudid.device?.versionModelNumber?? "N/A",
        "Catalog Number": data?.details.gudid.device?.catalogNumber?? "N/A",
        "Expiration Date": data?.details.udi?.expirationDate?? "N/A",
        "GMDN Terms": data?.details.gudid.device?.gmdnTerms?.gmdn?.[0].gmdnPTName?? "N/A",
        "GMDN Definition": data?.details.gudid.device?.gmdnTerms?.gmdn?.[0].gmdnPTDefinition?? "N/A",
        "Version Date": data?.details.gudid.device?.publicVersionDate?? "N/A",
        "Version Status": data?.details.gudid.device?.publicVersionStatus?? "N/A",
        "Version Number": data?.details.gudid.device?.publicVersionNumber?? "N/A",
        "Record Status": data?.details.gudid.device?.deviceRecordStatus?? "N/A",
        "Publish Date": data?.details.gudid.device?.devicePublishDate?? "N/A",
        "Contact Phone": data?.details.gudid.device?.contacts?.customerContact?.[0].phone?? "N/A",
        "Contact Email": data?.details.gudid.device?.contacts?.customerContact?.[0].email?? "N/A",
      }));

      console.log("Extracted Data:", expData);
      setExportData(expData)

}, [details])

  return (
    <div>
        {/* <div className='flex justify-between flex-wrap'>
            <p><span className='font-bold'>Device Id:</span> {details.device_id}</p>
            <p><span className='font-bold'>udi:</span> {details.device_id}</p>
        </div> */}

        <div className='flex justify-between flex-wrap'>
            <p><span className='font-bold'>Device Id:</span> {details.device_id}</p>
            <p className=' flex gap-4'><span className='font-bold'>udi:</span> {details.device_id} <span>
                {exportData?.length > 0 && <ExportExcel data={exportData} fileName={`Equipment Details - ${exportData[0]['Brand Name']}`}/>   } 
            </span> </p>
        </div>
        
        {/* {!error && !details && <div>Loading...</div>}
        {!!error && <ErrorPage error={error} />} */}
        {!!details && <DeviceDetailsEdit details={details} /> }
    </div>
  )
}
