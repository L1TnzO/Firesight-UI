import { Box, Flex, Link as ChakraLink } from '@chakra-ui/react';
import { Link as RouterLink, Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <Box>
      <Flex as="nav" bg="gray.800" color="white" padding="1.5rem">
        <ChakraLink as={RouterLink} to="/map" marginRight="1rem">
          Map View
        </ChakraLink>
        <ChakraLink as={RouterLink} to="/table" marginRight="1rem">
          Table View
        </ChakraLink>
        <ChakraLink as={RouterLink} to="/analytics" marginRight="1rem">
          Analytics
        </ChakraLink>
        <ChakraLink as={RouterLink} to="/create-incident">
          Create Incident
        </ChakraLink>
      </Flex>
      <Box padding="1.5rem">
        <Outlet />
      </Box>
    </Box>
  );
};

export default Layout;
