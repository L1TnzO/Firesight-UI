import {
  Box,
  Heading,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Button,
  Flex,
  useToast,
  TableContainer,
} from '@chakra-ui/react';
import incidents from '../data/incidents.json';

const TablePage = () => {
  const toast = useToast();

  const handleExport = () => {
    // This is a placeholder for the CSV export functionality
    toast({
      title: 'Exporting Data',
      description: 'This feature is not yet implemented.',
      status: 'info',
      duration: 3000,
      isClosable: true,
    });
  };

  return (
    <Box>
      <Flex justifyContent="space-between" alignItems="center" mb={4}>
        <Heading>Tabular Data View</Heading>
        <Button colorScheme="teal" onClick={handleExport}>
          Export to CSV
        </Button>
      </Flex>
      <TableContainer>
        <Table variant="simple">
          <Thead>
            <Tr>
              <Th>Incident ID</Th>
              <Th>Type</Th>
              <Th>Date</Th>
              <Th>Severity</Th>
              <Th>Prior History</Th>
            </Tr>
          </Thead>
          <Tbody>
            {incidents.map((incident) => (
              <Tr key={incident.id}>
                <Td>{incident.id}</Td>
                <Td>{incident.type}</Td>
                <Td>{new Date(incident.date).toLocaleString()}</Td>
                <Td>{incident.severity}</Td>
                <Td>{incident.hasPriorHistory ? 'Yes' : 'No'}</Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default TablePage;
