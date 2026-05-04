import React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import Stack from '@mui/material/Stack';
import { Typography, Card, CardContent, Button, Box } from '@mui/material';
import { PieChart, BarChart, Gauge } from '@mui/x-charts';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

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


const sectionLabel = {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color: '#e10600',
    mb: 1,
};

const statCard = {
    bgcolor: '#111111',
    border: '1px solid #27272a',
    borderRadius: 3,
    minWidth: 160,
};

const chartBox = {
    bgcolor: '#111111',
    border: '1px solid #27272a',
    borderRadius: 3,
    p: 3,
    flex: 1,
};


function DashboardPage() {
    return (
        <Box>
            {/* Header */}
            <Typography sx={sectionLabel}>Overview</Typography>
            <Typography variant="h4" sx={{ color: 'white', mb: 0.5 }}>
                Dashboard
            </Typography>
            <Typography variant="body2" sx={{ color: '#71717a', mb: 4 }}>
                Real-time summary of your F1 platform activity.
            </Typography>

            {/* Stat Cards */}
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mb: 4 }}>
                <Card sx={statCard}>
                    <CardContent>
                        <Typography variant="caption" sx={{ ...sectionLabel, mb: 0.5 }}>
                            Total Users
                        </Typography>
                        <Typography variant="h4" sx={{ color: 'white', fontWeight: 800 }}>
                            {rows.length}
                        </Typography>
                    </CardContent>
                </Card>
                <Card sx={statCard}>
                    <CardContent>
                        <Typography variant="caption" sx={{ ...sectionLabel, mb: 0.5 }}>
                            Average Age
                        </Typography>
                        <Typography variant="h4" sx={{ color: 'white', fontWeight: 800 }}>
                            {(
                                rows.reduce((sum, r) => sum + (r.age || 0), 0) /
                                rows.filter((r) => r.age !== null).length
                            ).toFixed(1)}
                        </Typography>
                    </CardContent>
                </Card>
            </Stack>

            {/* Gauges */}
            <Typography sx={sectionLabel}>Performance Gauges</Typography>
            <Box sx={{ ...chartBox, mb: 4, display: 'inline-flex', gap: 4 }}>
                <Gauge width={100} height={100} value={50} />
                <Gauge width={100} height={100} value={50} valueMin={10} valueMax={60} />
            </Box>

            {/* Charts */}
            <Typography sx={sectionLabel}>Analytics</Typography>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} sx={{ mb: 4 }}>
                <Box sx={chartBox}>
                    <BarChart
                        series={[
                            { data: [35, 44, 24, 34], label: 'Series 1', color: '#e10600' },
                            { data: [51, 6, 49, 30], label: 'Series 2', color: '#71717a' },
                        ]}
                        height={290}
                        xAxis={[{ data: ['Q1', 'Q2', 'Q3', 'Q4'], scaleType: 'band', label: 'Quarters' }]}
                    />
                </Box>

                <Box sx={chartBox}>
                    <PieChart
                        series={[{
                            data: [
                                { id: 0, value: 10, label: 'Series A', color: '#e10600' },
                                { id: 1, value: 15, label: 'Series B', color: '#71717a' },
                                { id: 2, value: 20, label: 'Series C', color: '#3f3f46' },
                            ],
                        }]}
                        width={380}
                        height={200}
                    />
                </Box>
            </Stack>

            {/* DataGrid */}
            <Typography sx={sectionLabel}>Users Overview</Typography>
            <Box
                sx={{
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
                }}
            >
                <DataGrid
                    rows={rows}
                    columns={columns}
                    initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
                    pageSizeOptions={[5]}
                    checkboxSelection
                    disableRowSelectionOnClick
                />
            </Box>

            {/* Map */}
            <Typography sx={sectionLabel}>Location Map</Typography>
            <Box
                sx={{
                    height: 500,
                    width: '100%',
                    border: '1px solid #27272a',
                    borderRadius: 3,
                    overflow: 'hidden',
                }}
            >
                <MapContainer center={[14.604253, 120.994314]} zoom={13} style={{ height: '100%', width: '100%' }}>
                    <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    />
                    <Marker position={[14.604253, 120.994314]}>
                        <Popup>
                            National University-Manila<br />
                            <p>551 M F Jhocson St, Sampaloc, Manila, 1008 Metro Manila</p>
                        </Popup>
                    </Marker>
                </MapContainer>
            </Box>
        </Box>
    );
}

export default DashboardPage;