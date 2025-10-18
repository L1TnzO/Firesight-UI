import {
  Box,
  Heading,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  SimpleGrid,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  useToast,
  VStack,
  Button,
  TableContainer,
} from '@chakra-ui/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import { useEffect } from 'react';
import L from 'leaflet';
import 'leaflet.heat';
import analyticsData from '../data/analytics.json';

const HeatmapLayer = ({ points }: { points: number[][] }) => {
  const map = useMap();

  useEffect(() => {
    if (points && points.length > 0) {
      const heatLayer = (L as any).heatLayer(points, { radius: 25 }).addTo(map);
      return () => {
        map.removeLayer(heatLayer);
      };
    }
  }, [map, points]);

  return null;
};


// Tactical Overview Components
const TacticalOverviewTab = () => {
  const { incidentsByType, dailyTrend, severityDistribution, incidentsByTimeSlot } = analyticsData.tacticalOverview;
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10}>
      <Box p={5} shadow="md" borderWidth="1px">
        <Heading fontSize="xl">Incidents by Type</Heading>
        <BarChart width={500} height={300} data={incidentsByType}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="type" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="count" fill="#8884d8" />
        </BarChart>
      </Box>
      <Box p={5} shadow="md" borderWidth="1px">
        <Heading fontSize="xl">Daily Incident Trend</Heading>
        <LineChart width={500} height={300} data={dailyTrend}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="count" stroke="#82ca9d" />
        </LineChart>
      </Box>
      <Box p={5} shadow="md" borderWidth="1px">
        <Heading fontSize="xl">Severity Distribution</Heading>
        <PieChart width={400} height={400}>
          <Pie data={severityDistribution} cx={200} cy={200} labelLine={false} label={({ name, percent }: any) => `${name}: ${(percent * 100).toFixed(0)}%`} outerRadius={80} fill="#8884d8" dataKey="value">
            {severityDistribution.map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
          </Pie>
          <Tooltip />
        </PieChart>
      </Box>
      <Box p={5} shadow="md" borderWidth="1px">
        <Heading fontSize="xl">Incidents by Time Slot</Heading>
        <BarChart width={500} height={300} data={incidentsByTimeSlot}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="count" fill="#8884d8" />
        </BarChart>
      </Box>
    </SimpleGrid>
  );
};


// Strategic Insights Tab
const StrategicInsightsTab = () => {
    const { annualTrend, quarterlyComparison } = analyticsData.strategicInsights;

    return (
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10}>
            <Box p={5} shadow="md" borderWidth="1px">
                <Heading fontSize="xl">Annual Trend</Heading>
                <LineChart width={500} height={300} data={annualTrend}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="count" stroke="#8884d8" />
                </LineChart>
            </Box>
            <Box p={5} shadow="md" borderWidth="1px">
                <Heading fontSize="xl">Quarterly Comparison</Heading>
                <BarChart width={500} height={300} data={quarterlyComparison}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="quarter" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" fill="#82ca9d" />
                </BarChart>
            </Box>
        </SimpleGrid>
    );
};


// Geospatial Analysis Tab
const GeospatialAnalysisTab = () => {
    const { heatmap, topIncidentZones } = analyticsData.geospatialAnalysis;
    const position: [number, number] = [34.0522, -118.2437]; // Default to Los Angeles

    return (
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10}>
            <Box height="400px">
                <MapContainer center={position} zoom={11} style={{ height: '100%', width: '100%' }}>
                    <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    />
                    <HeatmapLayer points={heatmap} />
                </MapContainer>
            </Box>
            <Box>
                <Heading fontSize="xl" mb={4}>Top Incident Zones</Heading>
                <TableContainer>
                  <Table variant="simple">
                      <Thead>
                          <Tr>
                              <Th>Zone</Th>
                              <Th isNumeric>Incidents</Th>
                              <Th isNumeric>Priority Index</Th>
                          </Tr>
                      </Thead>
                      <Tbody>
                          {topIncidentZones.map((zone, index) => (
                              <Tr key={index}>
                                  <Td>{zone.zone}</Td>
                                  <Td isNumeric>{zone.incidents}</Td>
                                  <Td isNumeric>{zone.priorityIndex}</Td>
                              </Tr>
                          ))}
                      </Tbody>
                  </Table>
                </TableContainer>
            </Box>
        </SimpleGrid>
    );
};


// Reporting Tab
const ReportingTab = () => {
    const toast = useToast();

    const handleGenerateReport = (reportType: string) => {
        toast({
            title: `Generating ${reportType} Report`,
            description: 'This feature is a placeholder and will be implemented in the future.',
            status: 'info',
            duration: 3000,
            isClosable: true,
        });
    };

    return (
        <Box p={5} shadow="md" borderWidth="1px">
            <Heading fontSize="xl" mb={4}>Generate Reports</Heading>
            <VStack spacing={4}>
                <Button colorScheme="teal" onClick={() => handleGenerateReport('District Frequency')}>
                    Generate District Frequency Report
                </Button>
                <Button colorScheme="blue" onClick={() => handleGenerateReport('Annual Summary')}>
                    Generate Annual Summary Report
                </Button>
            </VStack>
        </Box>
    );
};


const AnalyticsPage = () => {
  return (
    <Box>
      <Heading mb={4}>Analytics Dashboard</Heading>
      <Tabs variant="enclosed">
        <TabList>
          <Tab>Tactical Overview</Tab>
          <Tab>Strategic Insights</Tab>
          <Tab>Geospatial Analysis</Tab>
          <Tab>Reporting</Tab>
        </TabList>
        <TabPanels>
          <TabPanel>
            <TacticalOverviewTab />
          </TabPanel>
          <TabPanel>
            <StrategicInsightsTab />
          </TabPanel>
          <TabPanel>
            <GeospatialAnalysisTab />
          </TabPanel>
          <TabPanel>
            <ReportingTab />
          </TabPanel>
        </TabPanels>
      </Tabs>
    </Box>
  );
};

export default AnalyticsPage;
