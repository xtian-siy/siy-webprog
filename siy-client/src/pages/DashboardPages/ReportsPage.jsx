import { useRef } from 'react';
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import { BarChart } from "@mui/x-charts/BarChart";
import { Gauge } from "@mui/x-charts/Gauge";
import { PieChart } from "@mui/x-charts/PieChart";
import { DataGrid } from '@mui/x-data-grid';



const sectionLabel = {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color: '#e10600',
    mb: 1,
};

const chartBox = {
    bgcolor: '#111111',
    border: '1px solid #27272a',
    borderRadius: 3,
    p: 3,
    flex: 1,
};

const columns = [
    { field: 'id', headerName: 'ID', width: 90 },
    {
        field: 'firstName',
        headerName: 'First name',
        width: 150,
        editable: true,
    },
    {
        field: 'lastName',
        headerName: 'Last name',
        width: 150,
        editable: true,
    },
    {
        field: 'age',
        headerName: 'Age',
        type: 'number',
        width: 110,
        editable: true,
    },
    {
        field: 'fullName',
        headerName: 'Full name',
        description: 'This column has a value getter and is not sortable.',
        sortable: false,
        width: 160,
        valueGetter: (value, row) => `${row.firstName || ''} ${row.lastName || ''}`,
    },
];

const rows = [
    { id: 1, lastName: 'Snow', firstName: 'Jon', age: 14 },
    { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 31 },
    { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 31 },
    { id: 4, lastName: 'Stark', firstName: 'Arya', age: 11 },
    { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: null },
    { id: 6, lastName: 'Melisandre', firstName: null, age: 150 },
    { id: 7, lastName: 'Clifford', firstName: 'Ferrara', age: 44 },
    { id: 8, lastName: 'Frances', firstName: 'Rossini', age: 36 },
    { id: 9, lastName: 'Roxie', firstName: 'Harvey', age: 65 },
];


const ReportsPage = () => {
    const printRef = useRef(null);
   

    const handlePrint = () => {
        const printContent = printRef.current;

        if (!printContent) {
            return;
        }

        const printWindow = window.open('', '_blank', 'width=1200,height=900');

        if (!printWindow) {
            return;
        }

        const headMarkup = Array.from(
            document.querySelectorAll('style, link[rel="stylesheet"]')
        )
            .map((node) => node.outerHTML)
            .join('');

        const exportedAt = new Intl.DateTimeFormat('en-US', {
            dateStyle: 'long',
            timeStyle: 'short',
        }).format(new Date());

        printWindow.document.write(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Print Report</title>
    ${headMarkup}
    <style>
        @page {
            size: A4;
            margin: 16mm;
        }

        * {
            box-sizing: border-box;
        }

        body {
            margin: 0;
            font-family: Arial, Helvetica, sans-serif;
            background: #fff;
            color: #1f2937;
        }
        
        .report-shell {
            padding: 28px;
        }

        .report-header {
            margin-bottom: 24px;
            padding-bottom: 14px;
            border-bottom: 1px solid #d1d5db;
        }

        .report-header h1 {
            margin: 0 0 6px;
            font-size: 28px;
            font-weight: 700;
        }

        .report-header p {
            margin: 0;
            font-size: 14px;
            color: #6b7280;
            line-height: 1.5;
        }

        .report-content .MuiCard-root {
            box-shadow: none !important;
            border: 1px solid #e5e7eb;
            break-inside: avoid;
            page-break-inside: avoid;
        }

        .report-content .MuiCardContent-root {
            padding: 20px;
        }

        .report-content svg {
            max-width: 100%;
        }
    </style>
</head>
<body>
    <main class="report-shell">
        <header class="report-header">
           <h1>Reports Summary</h1>
            <p>Analytics overview for generated reports, category breakdown, and completion performance.</p>
            <p>Prepared on ${exportedAt}</p>
        </header>
        <section class="report-content">
            ${printContent.outerHTML}
        </section>
    </main>
</body>
</html>
    `);
        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
    };

    return (
        <Box>
            <Box
                sx={{
                    mb: 3,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 2,
                    flexWrap: 'wrap',
                }}
            >
                <Box>
                    <Typography sx={sectionLabel}>
                        Report Page
                    </Typography>
                    <Typography variant="h4" gutterBottom>
                        Reports
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#71717a', mb: 4 }}>
                        Report analytics overview showing generated reports,
                        category breakdown, and current completion performance.
                    </Typography>
                </Box>


                <div sx={{ display: 'flex', gap: 16, flexWrap: 'wrap' }} >
                    <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
                        <Button variant="contained" size="large" sx={{ width: { xs: '100%', sm: 'auto' } }}>Generate</Button>
                        <Button variant="outlined" size="large" onClick={handlePrint} sx={{ width: { xs: '100%', sm: 'auto' } }}>Export</Button>
                         <Button variant="contained" size="large" sx={{ width: { xs: '100%', sm: 'auto' } }}>Filter</Button>
                    </Stack>
                </div>
            </Box>

            <Stack ref={printRef} spacing={3}>

                {/* Monthly Report Output */}
                <Box>
                    <CardContent>
                        <Typography sx={sectionLabel}>Monthly Report Output</Typography>

                        <Box sx={chartBox}>
                            <BarChart
                                series={[
                                    { data: [18, 24, 20, 27], label: "Generated", color: '#e10600' },
                                    { data: [12, 19, 17, 23], label: "Completed", color: '#71717a' },
                                ]}
                                height={300}
                                xAxis={[
                                    {
                                        data: ["January", "February", "March", "April"],
                                        scaleType: "band",
                                        label: "Months",
                                    },
                                ]}
                            />
                        </Box>
                    </CardContent>
                </Box>

                {/* Report Category Share */}
                <Typography sx={sectionLabel}>Report Category Share</Typography>
                <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} sx={{ mb: 4 }}>

                    {/* pie chart */}
                    <Box sx={chartBox}>
                        <PieChart
                            series={[
                                {
                                    data: [
                                        { id: 0, value: 14, label: "Sales", color: '#e10600' },
                                        { id: 1, value: 10, label: "Users", color: '#71717a' },
                                        { id: 2, value: 18, label: "Inventory", color: '#3f3f46' },
                                        { id: 3, value: 6, label: "Finance", color: '#ffffff' },
                                    ],
                                },
                            ]}
                            width={280}
                            height={220}
                        />
                    </Box>


                    {/* Completion Rate */}
                    <Box sx={chartBox}>
                        <Box
                            sx={{
                                minHeight: 220,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <Gauge width={180} height={180} value={78} />
                        </Box>

                    </Box>
                </Stack >

                {/* Monthly users Output */}
                <Typography sx={sectionLabel}>Users Overview</Typography>
                <Box sx={{
                    height: 400,
                    width: '100%',
                    mb: 4,
                    border: '1px solid #27272a',
                    borderRadius: 3,
                    overflow: 'hidden',
                    '& .MuiDataGrid-root': { border: 'none', color: 'white' },
                    '& .MuiDataGrid-columnHeaders': { bgcolor: '#1a1a1a', borderBottom: '1px solid #27272a' },
                    '& .MuiDataGrid-cell': { borderBottom: '1px solid #1f1f1f' },
                    '& .MuiDataGrid-footerContainer': { bgcolor: '#111111', borderTop: '1px solid #27272a' },
                    '& .MuiCheckbox-root': { color: '#71717a' },
                    '& .Mui-selected': { bgcolor: 'rgba(225,6,0,0.08) !important' },
                }}>

                    <DataGrid
                        rows={rows}
                        columns={columns}
                        experimentalFeatures={{ newEditingApi: true }}
                        initialState={{
                            pagination: {
                                paginationModel: {
                                    pageSize: 5,
                                },
                            },
                        }}
                        pageSizeOptions={[5]}
                        checkboxSelection
                        disableRowSelectionOnClick
                    />

                </Box>
            </Stack>
        </Box>

    );
};

export default ReportsPage;
