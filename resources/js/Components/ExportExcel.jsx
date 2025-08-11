import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';

const ExportExcel = ({ fileName, data }) => {
  const exportToExcel = async () => {
    // Create a new workbook and worksheet
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Sheet1');

    // Extract columns from the first row of data (assuming all rows have the same structure)
    if (data.length > 0) {
      // Dynamically define columns based on the keys in the first data object
      const columns = Object.keys(data[0]).map(key => ({
        header: key.charAt(0).toUpperCase() + key.slice(1), // Capitalize header
        key: key,
        width: 20 // Adjust width as needed
      }));
      worksheet.columns = columns;

      // Add data rows
      data.forEach(row => worksheet.addRow(row));
    }

    // Generate Excel file as a buffer
    const buffer = await workbook.xlsx.writeBuffer();

    // Create a Blob from the buffer and save the file
    const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    saveAs(blob, fileName || 'download.xlsx');
  };

  return (
    <>
        <button onClick={exportToExcel} className='hover:cursor-pointer hover:bg-amber-200 rounded-full border-amber-200 border-4 p-1' >
            <svg  xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>  
        </button>

    </>
  );
};

export default ExportExcel;