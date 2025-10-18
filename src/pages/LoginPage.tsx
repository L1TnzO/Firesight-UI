import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  VStack,
  Heading,
  useToast,
} from '@chakra-ui/react';
import { Formik, Form, Field, FieldProps } from 'formik';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const navigate = useNavigate();
  const toast = useToast();

  return (
    <Box
      height="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      bg="gray.50"
    >
      <Box
        p={8}
        maxWidth="500px"
        borderWidth={1}
        borderRadius={8}
        boxShadow="lg"
        bg="white"
      >
        <VStack spacing={4}>
          <Heading>Login</Heading>
          <Formik
            initialValues={{ username: '', password: '' }}
            onSubmit={(values, actions) => {
              // Mock authentication logic
              if (values.username === 'admin' && values.password === 'password') {
                toast({
                  title: 'Login Successful.',
                  description: "Welcome back!",
                  status: 'success',
                  duration: 3000,
                  isClosable: true,
                });
                navigate('/map'); // Redirect to map view on successful login
              } else {
                toast({
                  title: 'Invalid Credentials.',
                  description: 'Please check your username and password.',
                  status: 'error',
                  duration: 5000,
                  isClosable: true,
                });
              }
              actions.setSubmitting(false);
            }}
          >
            {(props) => (
              <Form>
                <VStack spacing={4}>
                  <Field name="username">
                    {({ field }: FieldProps) => (
                      <FormControl>
                        <FormLabel htmlFor="username">Username</FormLabel>
                        <Input {...field} id="username" placeholder="Enter your username" />
                      </FormControl>
                    )}
                  </Field>
                  <Field name="password">
                    {({ field }: FieldProps) => (
                      <FormControl>
                        <FormLabel htmlFor="password">Password</FormLabel>
                        <Input
                          {...field}
                          id="password"
                          type="password"
                          placeholder="Enter your password"
                        />
                      </FormControl>
                    )}
                  </Field>
                  <Button
                    mt={4}
                    colorScheme="teal"
                    isLoading={props.isSubmitting}
                    type="submit"
                    width="full"
                  >
                    Login
                  </Button>
                </VStack>
              </Form>
            )}
          </Formik>
        </VStack>
      </Box>
    </Box>
  );
};

export default LoginPage;
