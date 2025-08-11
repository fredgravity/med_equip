import React, { useEffect, useState } from 'react'
import DeviceDetails from '../Components/DeviceDetails';
import ErrorPage from '../Components/ErrorPage';
import ExportExcel from '../Components/ExportExcel';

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

    function cleanUri(uri){
        return uri.replace(/[\x00-\x1F\x7F]/g, '')
    }

    const [details, setDetails] = useState(null);
    const [error, setError] = useState(null);
    const [exportData, setExportData] = useState(null);

    useEffect(() => {
  if (!device_id) return; // no id, nothing to fetch

  async function fetchAndProcessData() {
    try {
      const urls = [
        `https://accessgudid.nlm.nih.gov/api/v3/devices/lookup.json?udi=${getLastTenDigits(device_id)}`,
        `https://accessgudid.nlm.nih.gov/api/v3/devices/lookup.json?udi=${cleanUri(device_id)}`,
        `https://accessgudid.nlm.nih.gov/api/v3/devices/lookup.json?di=${device_id}`,
      ];

      let fetchedData = null;

      for (const url of urls) {
        const res = await fetch(url);
        if (res.ok) {
          const json = await res.json();
          fetchedData = Array.isArray(json) ? json : [json];
          break;
        }
      }

      if (!fetchedData) {
        setError({
          title: "Product Not Found",
          msg: "Sorry, we couldn’t find the product you’re looking for.",
        });
        return;
      }

      // ✅ Immutable update so React sees the change
      setDetails(fetchedData);

      // Run your mapping logic immediately here
      const expData = fetchedData.map(data => ({
        "Brand Name": data?.gudid?.device?.brandName ?? "N/A",
        "Device Description": data?.gudid.device.deviceDescription?? "N/A",
        "Company Name": data?.gudid.device.companyName?? "N/A",
        "Commercial Distribution": data?.gudid.device.deviceCommDistributionStatus?? "N/A",
        "Device Sizes": data?.gudid.device.deviceSizes?.deviceSize.map(
            (d) =>
              `${d.sizeType ?? ""} ${d.size?.value ?? ""} ${d.size?.unit ?? ""}`.trim()
            )
          .join(", ")?? "N/A",
        "Version or Model": data?.gudid.device.versionModelNumber?? "N/A",
        "Catalog Number": data?.gudid.device.catalogNumber?? "N/A",
        "Expiration Date": data?.udi?.expirationDate?? "N/A",
        "GMDN Terms": data?.gudid.device.gmdnTerms?.gmdn?.[0].gmdnPTName?? "N/A",
        "GMDN Definition": data?.gudid.device.gmdnTerms?.gmdn?.[0].gmdnPTDefinition?? "N/A",
        "Version Date": data?.gudid.device.publicVersionDate?? "N/A",
        "Version Status": data?.gudid.device.publicVersionStatus?? "N/A",
        "Version Number": data?.gudid.device.publicVersionNumber?? "N/A",
        "Record Status": data?.gudid.device.deviceRecordStatus?? "N/A",
        "Publish Date": data?.gudid.device.devicePublishDate?? "N/A",
        "Contact Phone": data?.gudid.device.contacts?.customerContact?.[0].phone?? "N/A",
        "Contact Email": data?.gudid.device.contacts?.customerContact?.[0].email?? "N/A",
      }));

      console.log("Extracted Data:", expData);
      setExportData(expData)

    } catch (error) {
      console.error(error);
      setError({
        title: "Technical Error",
        msg: "Oops! Something went wrong, please try again later.",
      });
    }
  }

  fetchAndProcessData();
}, [device_id]); // rerun if device_id changes

console.log(!!error)
console.log(details)

  return (
    <div>
        <div className='flex justify-between flex-wrap'>
            <p><span className='font-bold'>Device Id:</span> {device_id}</p>
            <p className=' flex gap-4'><span className='font-bold'>udi:</span> {getLastTenDigits(device_id)} <span>
                {exportData?.length > 0 && <ExportExcel data={exportData} fileName={`Equipment Details - ${exportData[0]['Brand Name']}`}/> }
            </span> </p>
        </div>
        
        {!error && !details && <div>Loading...</div>}
        {!!error && <ErrorPage error={error} />}
        {!!details && !error && <DeviceDetails details={details[0]} /> }
    </div>
  )
}
