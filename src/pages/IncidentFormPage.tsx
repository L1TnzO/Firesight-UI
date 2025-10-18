import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  VStack,
  Heading,
  useToast,
  Select,
  Textarea,
  Flex,
  FormErrorMessage,
} from '@chakra-ui/react';
import { Formik, Form, Field, FieldProps } from 'formik';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';

// Validation Schema using Yup
const IncidentSchema = Yup.object().shape({
  type: Yup.string().required('Incident type is required'),
  date: Yup.date().required('Date is required'),
  severity: Yup.string().required('Severity is required'),
  description: Yup.string().min(10, 'Description is too short').required('Description is required'),
  latitude: Yup.number().required('Latitude is required'),
  longitude: Yup.number().required('Longitude is required'),
});

const IncidentFormPage = () => {
  const navigate = useNavigate();
  const toast = useToast();

  return (
    <Box p={8}>
      <Heading mb={6}>Create New Incident</Heading>
      <Formik
        initialValues={{
          type: '',
          date: '',
          severity: '',
          description: '',
          latitude: '',
          longitude: '',
        }}
        validationSchema={IncidentSchema}
        onSubmit={(values, actions) => {
          console.log(values);
          toast({
            title: 'Incident Created.',
            description: "The new incident has been successfully saved.",
            status: 'success',
            duration: 5000,
            isClosable: true,
          });
          actions.setSubmitting(false);
          navigate('/map'); // Redirect after submission
        }}
      >
        {(props) => (
          <Form>
            <VStack spacing={4}>
              <Field name="type">
                {({ field, form }: FieldProps) => (
                  <FormControl isInvalid={!!form.errors.type && !!form.touched.type}>
                    <FormLabel htmlFor="type">Incident Type</FormLabel>
                    <Select {...field} id="type" placeholder="Select incident type">
                      <option value="Structural Fire">Structural Fire</option>
                      <option value="Vehicle Accident">Vehicle Accident</option>
                      <option value="Medical Emergency">Medical Emergency</option>
                      <option value="Hazardous Material">Hazardous Material</option>
                    </Select>
                    <FormErrorMessage>{form.errors.type as string}</FormErrorMessage>
                  </FormControl>
                )}
              </Field>

              <Field name="severity">
                {({ field, form }: FieldProps) => (
                  <FormControl isInvalid={!!form.errors.severity && !!form.touched.severity}>
                    <FormLabel htmlFor="severity">Severity</FormLabel>
                    <Select {...field} id="severity" placeholder="Select severity">
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </Select>
                    <FormErrorMessage>{form.errors.severity as string}</FormErrorMessage>
                  </FormControl>
                )}
              </Field>

              <Field name="date">
                {({ field, form }: FieldProps) => (
                  <FormControl isInvalid={!!form.errors.date && !!form.touched.date}>
                    <FormLabel htmlFor="date">Date and Time</FormLabel>
                    <Input {...field} id="date" type="datetime-local" />
                    <FormErrorMessage>{form.errors.date as string}</FormErrorMessage>
                  </FormControl>
                )}
              </Field>

              <Field name="description">
                {({ field, form }: FieldProps) => (
                  <FormControl isInvalid={!!form.errors.description && !!form.touched.description}>
                    <FormLabel htmlFor="description">Description</FormLabel>
                    <Textarea {...field} id="description" placeholder="Enter a detailed description" />
                    <FormErrorMessage>{form.errors.description as string}</FormErrorMessage>
                  </FormControl>
                )}
              </Field>

              <Flex width="100%" justifyContent="space-between">
                <Field name="latitude">
                  {({ field, form }: FieldProps) => (
                    <FormControl isInvalid={!!form.errors.latitude && !!form.touched.latitude} width="48%">
                      <FormLabel htmlFor="latitude">Latitude</FormLabel>
                      <Input {...field} id="latitude" type="number" placeholder="Enter latitude" />
                      <FormErrorMessage>{form.errors.latitude as string}</FormErrorMessage>
                    </FormControl>
                  )}
                </Field>
                <Field name="longitude">
                  {({ field, form }: FieldProps) => (
                    <FormControl isInvalid={!!form.errors.longitude && !!form.touched.longitude} width="48%">
                      <FormLabel htmlFor="longitude">Longitude</FormLabel>
                      <Input {...field} id="longitude" type="number" placeholder="Enter longitude" />
                      <FormErrorMessage>{form.errors.longitude as string}</FormErrorMessage>
                    </FormControl>
                  )}
                </Field>
              </Flex>

              <Flex mt={4} width="100%" justifyContent="flex-end">
                <Button variant="outline" onClick={() => navigate(-1)} mr={4}>
                  Cancel
                </Button>
                <Button
                  colorScheme="teal"
                  isLoading={props.isSubmitting}
                  type="submit"
                >
                  Save Incident
                </Button>
              </Flex>
            </VStack>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default IncidentFormPage;
