import React from 'react';
import { Typography, Box } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';

const columns = [
    { field: 'id', headerName: 'ID', width: 90 },
    { field: 'firstName', headerName: 'First name', width: 150, editable: true },
    { field: 'lastName', headerName: 'Last name', width: 150, editable: true },
    { field: 'age', headerName: 'Age', type: 'number', width: 110, editable: true },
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

const UsersPage = () => {
    return (
        <Box>
            {/* Header */}
            <Typography sx={sectionLabel}>Management</Typography>
            <Typography variant="h4" sx={{ color: 'white', mb: 0.5 }}>
                User Management
            </Typography>
            <Typography variant="body2" sx={{ color: '#71717a', mb: 4 }}>
                View, edit, and manage all registered users.
            </Typography>

            {/* DataGrid */}
            <Box
                sx={{
                    height: 400,
                    width: '100%',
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
        </Box>
    );
};

export default UsersPage;