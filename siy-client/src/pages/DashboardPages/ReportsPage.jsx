import React from 'react';

import { DataGrid } from '@mui/x-data-grid';

import { Typography, Card, CardContent, Button, Box, Stack, Paper, Grid } from '@mui/material';
import { PieChart, BarChart, Gauge } from '@mui/x-charts';
import 'leaflet/dist/leaflet.css';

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

const ReportsPage = () => {
    return (
        <Box>
            {/* Header */}
            <Typography sx={sectionLabel}>Analytics</Typography>
            <Typography variant="h4" sx={{ color: 'white', mb: 0.5 }}>
                Analytics Reports
            </Typography>
            <Typography variant="body2" sx={{ color: '#71717a', mb: 4 }}>
                Overview of system performance and user activity.
            </Typography>

            {/* Gauges */}
            <Typography sx={sectionLabel}>Performance Gauges</Typography>
            <Box sx={{ ...chartBox, mb: 4, display: 'inline-flex', gap: 4 }}>
                <Gauge width={100} height={100} value={50} />
                <Gauge width={100} height={100} value={50} valueMin={10} valueMax={60} />
            </Box>

            {/* Charts */}
            <Typography sx={sectionLabel}>Quarterly Breakdown</Typography>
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
        </Box>
    );
};

export default ReportsPage;