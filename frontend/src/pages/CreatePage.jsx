import { Heading, Container, VStack } from '@chakra-ui/react';
import React from 'react'

const CreatePage = () => {

  const [product, setProduct] = useState({
    name : "",
    price : "",
    image : ""
  });

  return (
    <Container maxW={"container.sm"}>
      <VStack spacing={8}>
        <Heading as={"h1"}>
          Create a new product
        </Heading>
      </VStack>
    </Container>
  )
}

export default CreatePage;