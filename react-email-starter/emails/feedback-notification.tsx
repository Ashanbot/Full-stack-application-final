import {
  Body,
  Container,
  Head,
  Html,
  Preview,
  Section,
  Text,
} from '@react-email/components';
import * as React from 'react';

interface FeedbackEmailProps {
  userName: string;
  userEmail: string;
  content: string;
  rating: number;
}

export const FeedbackEmail = ({
  userName = 'John Doe',
  userEmail = 'john@example.com',
  content = 'Great service!',
  rating = 5,
}: FeedbackEmailProps) => {
  const renderStars = (rating: number) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  return (
    <Html>
      <Head />
      <Preview>New feedback received from {userName}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section>
            <Text style={heading}>New Feedback Received</Text>
            <Text style={paragraph}>
              <strong>From:</strong> {userName} ({userEmail})
            </Text>
            <Text style={paragraph}>
              <strong>Rating:</strong> {renderStars(rating)} ({rating}/5)
            </Text>
            <Text style={paragraph}>
              <strong>Message:</strong>
            </Text>
            <Text style={feedbackContent}>{content}</Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

const main = {
  backgroundColor: '#f6f9fc',
  fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: '#ffffff',
  margin: '0 auto',
  padding: '20px 0 48px',
  marginBottom: '64px',
};

const heading = {
  fontSize: '24px',
  letterSpacing: '-0.5px',
  lineHeight: '1.3',
  fontWeight: '400',
  color: '#484848',
  padding: '17px 0 0',
};

const paragraph = {
  margin: '0 0 15px',
  fontSize: '15px',
  lineHeight: '1.4',
  color: '#3c4149',
};

const feedbackContent = {
  margin: '0 0 15px',
  fontSize: '15px',
  lineHeight: '1.4',
  color: '#3c4149',
  backgroundColor: '#f8f9fa',
  padding: '16px',
  borderRadius: '4px',
  border: '1px solid #e1e8ed',
};

export default FeedbackEmail;