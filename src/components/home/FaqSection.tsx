'use client';

import { Box, Container, Heading, Text, VStack } from '@chakra-ui/react';
import { AnimatedSection } from '../ui/AnimatedSection';
import { FAQ_ITEMS } from '@/lib/faq-content';

export default function FaqSection() {
  return (
    <Box as="section" id="faq" py={20} bg="white">
      <Container maxW="1240px">
        <AnimatedSection>
          <VStack spacing={4} textAlign="center" mb={12}>
            <Heading
              as="h2"
              size="xl"
              fontWeight="400"
              fontFamily="var(--font-alice), serif !important"
              color="neutral.900"
            >
              Frequently Asked Questions
            </Heading>
            <Text fontSize="lg" color="neutral.500" maxW="2xl">
              Everything players ask before applying — applications are free,
              and we typically respond within 48 hours.
            </Text>
          </VStack>

          <VStack spacing={3} align="stretch" maxW="860px" mx="auto">
            {FAQ_ITEMS.map((item) => (
              <Box
                key={item.q}
                as="details"
                borderRadius="md"
                border="1px solid"
                borderColor="neutral.200"
                bg="neutral.50"
                px={6}
                py={4}
                sx={{
                  _open: { bg: 'white', borderColor: 'neutral.300' },
                }}
              >
                <Box
                  as="summary"
                  cursor="pointer"
                  fontWeight="500"
                  color="neutral.900"
                  fontSize="md"
                  _hover={{ color: 'brand.500' }}
                >
                  {item.q}
                </Box>
                <Text mt={3} color="neutral.500" fontSize="md">
                  {item.a}
                </Text>
              </Box>
            ))}
          </VStack>
        </AnimatedSection>
      </Container>
    </Box>
  );
}
