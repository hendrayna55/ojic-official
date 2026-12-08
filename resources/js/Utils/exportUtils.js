import { jsPDF } from "jspdf";
import { autoTable } from 'jspdf-autotable'
import * as XLSX from "xlsx";

export const exportToExcel1 = (filteredData, activeColumns) => {
    // Ambil kolom dan data yang sedang tampil
    const exportData = filteredData.map((row) => {
        const rowData = {};
        activeColumns.forEach((col) => {
            rowData[col.name] = col.selector ? col.selector(row) : "";
        });
        return rowData;
    });

    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Data");
    XLSX.writeFile(wb, "data_export.xlsx");
}

export const exportToPdf1 = (filteredData, activeColumns) => {
    const doc = new jsPDF({
        orientation: "landscape",
    });
    doc.text("Data Export", 14, 10);

    const tableData = filteredData.map((row) =>
        activeColumns.map((col) => col.selector ? col.selector(row) : "")
    );

    // Pastikan Anda menggunakan autoTable dengan benar
    autoTable(doc, {
        head: [activeColumns.map((col) => col.name)],
        body: tableData,
        styles: { fontSize: 8, halign: "center", valign: "middle" },
        headStyles: { fillColor: "#0c3f50", textColor: "#ffffff", fontStyle: "bold" },
    });

    doc.save("DataTable_Export.pdf");
};

export const handlePrintTable1 = (filteredData, activeColumns) => {
    console.log('filteredData => ', filteredData);
    
    const printContent = `
        <table border="1" cellspacing="0" cellpadding="4" style="width:100%;font-size:12px;border-collapse:collapse;">
            <thead style="background-color:#0c3f50;color:white;">
                <tr>${activeColumns.map(col => `<th>${col.name}</th>`).join("")}</tr>
            </thead>
            <tbody>
                ${filteredData.map(row => `
                <tr>${activeColumns.map(col => `<td>${col.selector ? col.selector(row) : ""}</td>`).join("")}</tr>
                `).join("")}
            </tbody>
        </table>
    `;
    const printWindow = window.open("", "_blank");
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
};

// Taruh ini di paling atas file
const formatEmptyValue = (val) => {
    // Cek kalo nilainya null, undefined, atau string kosong
    if (val == null || val == "null" || val == undefined || val === "") {
        return "-";
    }
    // Kalo ada isinya (termasuk angka 0 atau boolean false), balikin apa adanya
    return val;
};

export const exportToExcel = (filteredData, activeColumns) => {
    
    // Proses data: Ambil HANYA kolom yang aktif dan format nilainya
    const processedData = filteredData.map(row => {
        const newRow = {};
        
        // Loop HANYA pada kolom yang aktif (ini juga ngilangin __raw)
        activeColumns.forEach(col => {
            // Ambil nilainya berdasarkan nama kolom (key)
            const rawValue = row[col.name]; 
            // Format nilainya pake helper lo
            newRow[col.name] = formatEmptyValue(rawValue); 
        });
        
        return newRow;
    });

    // SEKARANG, gunakan 'processedData' yang sudah bersih dan terformat
    const ws = XLSX.utils.json_to_sheet(processedData); 
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Data");
    XLSX.writeFile(wb, "data_export.xlsx");
};

export const exportToPdf = (filteredData, activeColumns) => {
    const doc = new jsPDF({
        orientation: "landscape",
    });
    doc.text("Data Export", 14, 10);

    // UBAH BAGIAN INI:
    // Ambil value dari row berdasarkan col.name, BUKAN panggil col.selector
    const tableData = filteredData.map((row) =>
        activeColumns.map((col) => formatEmptyValue(row[col.name])) // Ambil value berdasarkan key
    );

    autoTable(doc, {
        head: [activeColumns.map((col) => col.name)],
        body: tableData,
        styles: { fontSize: 8, halign: "center", valign: "middle" },
        headStyles: { fillColor: "#0c3f50", textColor: "#ffffff", fontStyle: "bold" },
    });

    doc.save("DataTable_Export.pdf");
};

export const handlePrintTable = (filteredData, activeColumns) => {
    // UBAH BAGIAN INI:
    const printContent = `
        <table border="1" cellspacing="0" cellpadding="4" style="width:100%;font-size:12px;border-collapse:collapse;">
            <thead style="background-color:#0c3f50;color:white;">
                <tr>${activeColumns.map(col => `<th>${col.name}</th>`).join("")}</tr>
            </thead>
            <tbody>
                ${filteredData.map(row => `
                <tr>${activeColumns.map(col => `
                    <td>${formatEmptyValue(row[col.name])}</td>
                `).join("")}</tr>
                `).join("")}
            </tbody>
        </table>
    `;
    // ... (sisanya sama)
    const printWindow = window.open("", "_blank");
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
};