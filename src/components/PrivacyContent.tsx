'use client';

import Link from "next/link";
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  UnorderedList,
  ListItem,
} from "@chakra-ui/react";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <VStack align="start" spacing={3} w="full">
    <Heading as="h2" size="md" fontWeight="500" color="neutral.900">
      {title}
    </Heading>
    {children}
  </VStack>
);

export default function PrivacyContent() {
  return (
    <Box pt={{ base: "100px", md: "140px" }} pb={20} bg="white">
      <Container maxW="860px">
        <VStack align="start" spacing={8}>
          <VStack align="start" spacing={3} w="full">
            <Heading as="h1" size="xl" fontWeight="400" fontFamily="var(--font-alice), serif !important" color="neutral.900">
              Privacy Policy
            </Heading>
            <Text color="neutral.500">
              How we collect, use and protect your personal information. Last
              updated: December 2026.
            </Text>
          </VStack>

          <Section title="Who we are">
            <Text color="neutral.500">
              Affillia Sports (&quot;we&quot;, &quot;us&quot;) is a football
              agency representing elite and semi-professional players. For any
              privacy question or request, contact us at{" "}
              <Text as="span" color="brand.500">
                info@affilliasports.com
              </Text>
              . We are based in the United Kingdom and follow UK data
              protection law (UK GDPR).
            </Text>
          </Section>

          <Section title="What we collect">
            <UnorderedList spacing={2} pl={4} color="neutral.500">
              <ListItem>
                <strong>Player applications:</strong> full name, date of birth,
                contact details (email, phone), playing position, club history,
                playing history, nationality, and any CV or video you upload.
              </ListItem>
              <ListItem>
                <strong>Interest registrations:</strong> name, email and
                optional phone number when you register interest in the player
                portal.
              </ListItem>
              <ListItem>
                <strong>AI Scout conversations:</strong> the messages you send
                during an AI-assisted interview, used to build your scouting
                profile.
              </ListItem>
            </UnorderedList>
          </Section>

          <Section title="Why we use it">
            <UnorderedList spacing={2} pl={4} color="neutral.500">
              <ListItem>To assess applications and contact players and parents.</ListItem>
              <ListItem>To provide representation, guidance and development opportunities.</ListItem>
              <ListItem>To keep you informed about trials and showcases you have asked about.</ListItem>
            </UnorderedList>
            <Text color="neutral.500">
              We never sell your data, and we never use it for advertising.
              This site carries no advertising trackers.
            </Text>
          </Section>

          <Section title="Players under 18">
            <Text color="neutral.500">
              Applications for players under 18 must be made or approved by a
              parent or guardian, who gives consent on the player&apos;s
              behalf. Youth applications receive enhanced protection: stricter
              validation, restricted access and careful handling of all
              information provided.
            </Text>
          </Section>

          <Section title="Where your data lives">
            <Text color="neutral.500">
              Application data is stored in our secured database. Access is
              limited to authorised Affillia Sports staff. Data is processed in
              the UK/EU.
            </Text>
          </Section>

          <Section title="Who we share it with">
            <Text color="neutral.500">
              Nobody by default. Your information is shared outside Affillia
              Sports only when you give consent — for example, presenting your
              profile to a club or scout as part of progressing your career —
              or where the law requires it.
            </Text>
          </Section>

          <Section title="How long we keep it">
            <Text color="neutral.500">
              We keep application information while your application is active
              and for a reasonable period afterwards, in case opportunities
              arise. You can ask us to delete it at any time.
            </Text>
          </Section>

          <Section title="Your rights">
            <Text color="neutral.500">You can contact us at any time to:</Text>
            <UnorderedList spacing={2} pl={4} color="neutral.500">
              <ListItem>see the personal data we hold about you</ListItem>
              <ListItem>correct anything that is wrong</ListItem>
              <ListItem>delete your data and withdraw consent</ListItem>
              <ListItem>complain to the ICO (the UK data protection regulator) — ico.org.uk</ListItem>
            </UnorderedList>
          </Section>

          <Section title="Cookies">
            <Text color="neutral.500">
              This site uses no advertising or cross-site tracking cookies.
              Sign-in sessions for staff tools use strictly necessary cookies
              only.
            </Text>
          </Section>

          <HStack spacing={2} pt={4}>
            <Text color="neutral.500">
              Questions about your data? Email{" "}
              <Text as="span" color="brand.500">
                info@affilliasports.com
              </Text>{" "}
              or{" "}
              <Link href="/player-applications" style={{ color: "#2a2a2a", textDecoration: "underline" }}>
                apply through the site
              </Link>
              .
            </Text>
          </HStack>
        </VStack>
      </Container>
    </Box>
  );
}
