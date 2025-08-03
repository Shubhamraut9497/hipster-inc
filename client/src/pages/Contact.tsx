import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useTheme } from '@/contexts/ThemeContext';
import { useToast } from '@/hooks/use-toast';
import { contactFormSchema, ContactForm } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function Contact() {
  const { currentTheme } = useTheme();
  const { toast } = useToast();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch
  } = useForm<ContactForm>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      subject: 'General Inquiry',
      message: ''
    }
  });

  const mutation = useMutation({
    mutationFn: async (data: ContactForm) => {
      return apiRequest('POST', '/api/contact', data);
    },
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "Thank you for your message! We'll get back to you soon.",
      });
      reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send message. Please try again.",
        variant: "destructive",
      });
    }
  });

  const onSubmit = (data: ContactForm) => {
    mutation.mutate(data);
  };

  return (
    <section className="py-16 theme-background theme-transition">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className={`text-4xl font-bold text-center theme-text mb-8 animate-fade-in ${
            currentTheme === 'theme-1' ? 'font-inter' :
            currentTheme === 'theme-2' ? 'font-playfair' :
            'font-pacifico'
          }`}>
            Contact Us
          </h1>
          
          <form 
            onSubmit={handleSubmit(onSubmit)}
            className="theme-surface p-8 rounded-lg shadow-sm animate-fade-in theme-transition"
          >
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <Label htmlFor="firstName" className="block text-sm font-medium theme-text mb-2">
                  First Name *
                </Label>
                <Input
                  id="firstName"
                  {...register('firstName')}
                  className={`theme-background theme-text ${errors.firstName ? 'border-red-500' : ''}`}
                />
                {errors.firstName && (
                  <p className="text-red-500 text-sm mt-1">{errors.firstName.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="lastName" className="block text-sm font-medium theme-text mb-2">
                  Last Name *
                </Label>
                <Input
                  id="lastName"
                  {...register('lastName')}
                  className={`theme-background theme-text ${errors.lastName ? 'border-red-500' : ''}`}
                />
                {errors.lastName && (
                  <p className="text-red-500 text-sm mt-1">{errors.lastName.message}</p>
                )}
              </div>
            </div>
            
            <div className="mb-6">
              <Label htmlFor="email" className="block text-sm font-medium theme-text mb-2">
                Email Address *
              </Label>
              <Input
                id="email"
                type="email"
                {...register('email')}
                className={`theme-background theme-text ${errors.email ? 'border-red-500' : ''}`}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>
            
            <div className="mb-6">
              <Label htmlFor="subject" className="block text-sm font-medium theme-text mb-2">
                Subject *
              </Label>
              <Select
                value={watch('subject')}
                onValueChange={(value) => setValue('subject', value)}
              >
                <SelectTrigger className="theme-background theme-text">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="General Inquiry">General Inquiry</SelectItem>
                  <SelectItem value="Technical Support">Technical Support</SelectItem>
                  <SelectItem value="Feature Request">Feature Request</SelectItem>
                  <SelectItem value="Bug Report">Bug Report</SelectItem>
                  <SelectItem value="Partnership">Partnership</SelectItem>
                </SelectContent>
              </Select>
              {errors.subject && (
                <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>
              )}
            </div>
            
            <div className="mb-6">
              <Label htmlFor="message" className="block text-sm font-medium theme-text mb-2">
                Message *
              </Label>
              <Textarea
                id="message"
                rows={5}
                {...register('message')}
                placeholder="Tell us how we can help you..."
                className={`theme-background theme-text ${errors.message ? 'border-red-500' : ''}`}
              />
              {errors.message && (
                <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
              )}
            </div>
            
            <Button 
              type="submit" 
              className={`w-full py-3 font-semibold theme-transition ${
                currentTheme === 'theme-1' ? 'bg-blue-600 hover:bg-blue-700 text-white' :
                currentTheme === 'theme-2' ? 'bg-yellow-600 hover:bg-yellow-700 text-black' :
                'bg-pink-600 hover:bg-pink-700 text-white'
              }`}
              disabled={mutation.isPending}
            >
              {mutation.isPending ? 'Sending...' : 'Send Message'}
            </Button>
          </form>
          
          <div className="mt-12 text-center">
            <h3 className={`text-xl font-semibold theme-text mb-4 ${
              currentTheme === 'theme-2' ? 'font-playfair' : ''
            }`}>
              Other Ways to Reach Us
            </h3>
            <div className="flex justify-center space-x-8 theme-text-secondary">
              <div className="text-center">
                <i className={`fas fa-envelope text-2xl mb-2 ${
                  currentTheme === 'theme-1' ? 'text-blue-600' :
                  currentTheme === 'theme-2' ? 'text-yellow-500' :
                  'text-pink-600'
                }`}></i>
                <p>shubhamraut.raut9497@gmail.com</p>
              </div>
              <div className="text-center">
                <i className={`fas fa-phone text-2xl mb-2 ${
                  currentTheme === 'theme-1' ? 'text-blue-600' :
                  currentTheme === 'theme-2' ? 'text-yellow-500' :
                  'text-pink-600'
                }`}></i>
                <p>+91 9011516694</p>
              </div>
              <div className="text-center">
                <i className={`fas fa-map-marker-alt text-2xl mb-2 ${
                  currentTheme === 'theme-1' ? 'text-blue-600' :
                  currentTheme === 'theme-2' ? 'text-yellow-500' :
                  'text-pink-600'
                }`}></i>
                <p>India, Hyderabad</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
