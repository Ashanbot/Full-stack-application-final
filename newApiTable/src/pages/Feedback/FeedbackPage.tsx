import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { feedbackApi } from '@/services/feedbackApi';
import { sendFeedbackEmails } from '@/utils/emailService';
import { toast } from 'sonner';



export function FeedbackPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !email.trim() || !phone.trim() || !subject.trim() || !message.trim()) {
      toast.error('Please fill in all fields');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);
    try {
      // Save inquiry to database
      await feedbackApi.create({ content: message.trim(), rating: 5 });
      
      // Send emails via EmailJS
      const emailResult = await sendFeedbackEmails({
        userName: name.trim(),
        userEmail: email.trim(),
        content: message.trim(),
        subject: subject.trim(),
        phone: phone.trim(),
        message: message.trim()
      });
      
      if (emailResult.success) {
        toast.success('Inquiry submitted and emails sent successfully!');
      } else {
        toast.success('Inquiry submitted but email sending failed');
      }
      
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');

    } catch (error) {
      console.error('Feedback submission error:', error);
      toast.error('Failed to submit feedback');
    } finally {
      setIsSubmitting(false);
    }
  };



  return (
    <div className="flex justify-center p-20">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Submit Inquiry</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2 border rounded-md"
                placeholder="Your full name"
                required
              />
            </div>
            
            <div>
              <Label htmlFor="email">Email</Label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2 border rounded-md"
                placeholder="your@email.com"
                required
              />
            </div>
            
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <input
                type="tel"
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-2 border rounded-md"
                placeholder="Your phone number"
                required
              />
            </div>
            
            <div>
              <Label htmlFor="subject">Subject</Label>
              <input
                type="text"
                id="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full p-2 border rounded-md"
                placeholder="Inquiry subject"
                required
              />
            </div>
            
            <div>
              <Label htmlFor="message">Message</Label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full min-h-[100px] p-2 border rounded-md resize-none"
                placeholder="Your message..."
                required
              />
            </div>
            
            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}