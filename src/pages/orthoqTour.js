import video from '../assets/orthoq-tour.mp4';
import poster from '../assets/orthoq-tour.webp';

// The patient's side of OrthoQ, recorded from the app with a made-up patient
// and made-up doctors. at is the second in the video where a step starts.
const orthoqTour = {
  src: video,
  poster,
  glow: '#1b3c68',
  heading: 'How a patient uses OrthoQ',
  description: 'The OrthoQ app on a phone, from creating an account to changing the date of an appointment.',
  steps: [
    { at: 0, title: 'Create an account', text: 'New patients register once, then confirm their email address.' },
    { at: 6.6, title: 'Sign in', text: 'Patients only need their IC number and password.' },
    { at: 10.6, title: 'Ask the AI Assistant', text: 'It answers common questions, such as what to bring to the clinic.' },
    { at: 16.6, title: 'Find the right doctor', text: 'Patients describe their symptoms, then the app suggests a specialist.' },
    { at: 21.7, title: 'Book an appointment', text: 'The patient’s saved details are filled in automatically.' },
    { at: 28.1, title: 'Send the referral letter', text: 'A photo or PDF is enough for the clinic to review.' },
    { at: 33.63, title: 'Follow the visit', text: 'The date and time appear as soon as staff approve the booking.' },
    { at: 37.63, title: 'Change the date', text: 'Patients choose a new date and time, then staff approve the change.' },
    { at: 45.73, title: 'Update the profile', text: 'Patients can change their name, phone number and photo.' },
  ],
};

export default orthoqTour;
