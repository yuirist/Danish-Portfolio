import orthoqVideo from '../assets/orthoq-tour.mp4';
import orthoqPoster from '../assets/orthoq-tour.webp';
import vintradeVideo from '../assets/vintrade-tour.mp4';
import vintradePoster from '../assets/vintrade-tour.webp';
import weightVideo from '../assets/313akg-tour.mp4';
import weightPoster from '../assets/313akg-tour.webp';
import parcelVideo from '../assets/juneparcel-tour.mp4';
import parcelPoster from '../assets/juneparcel-tour.webp';

// Recordings of the apps, shown by PhoneTour. All people, items and numbers in
// them are made up. Each video shows only the screen and is 19.5:9. glow is a
// colour of the app. at is the second in the video where a step starts.
export const orthoqTour = {
  src: orthoqVideo,
  poster: orthoqPoster,
  glow: '#1b3c68',
  description: 'The OrthoQ app on a phone, from creating an account to changing the date of an appointment.',
  steps: [
    { at: 0, title: 'Create an account' },
    { at: 6.6, title: 'Sign in' },
    { at: 10.6, title: 'Ask the AI Assistant' },
    { at: 16.6, title: 'Find the right doctor' },
    { at: 21.7, title: 'Book an appointment' },
    { at: 28.1, title: 'Send the referral letter' },
    { at: 33.63, title: 'Follow the visit' },
    { at: 37.63, title: 'Change the date' },
    { at: 45.73, title: 'Update the profile' },
  ],
};

export const vintradeTour = {
  src: vintradeVideo,
  poster: vintradePoster,
  glow: '#5a4a14',
  description: 'The VINTRADE app on a phone, from joining with a UTHM email to buying a guitar and selling a desk fan.',
  steps: [
    { at: 0, title: 'Join with a UTHM email' },
    { at: 8.7, title: 'Browse the feed' },
    { at: 14.6, title: 'Save a find' },
    { at: 19.1, title: 'See the details' },
    { at: 23, title: 'Chat with the seller' },
    { at: 29, title: 'Pay in the app' },
    { at: 35, title: 'Sell an item' },
    { at: 45.6, title: 'Check the profile' },
  ],
};

export const weightTour = {
  src: weightVideo,
  poster: weightPoster,
  glow: '#14503d',
  description: 'The 313A kg app on a phone, from adding this week’s weight through private progress and the family group to the challenge.',
  steps: [
    { at: 0, title: 'Add this week’s weight' },
    { at: 5.4, title: 'See it saved' },
    { at: 10.8, title: 'Follow the progress' },
    { at: 13.3, title: 'Check the goal' },
    { at: 16.9, title: 'See the family group' },
    { at: 24.2, title: 'Join the challenge' },
    { at: 27.8, title: 'Read how it works' },
  ],
};

export const parcelTour = {
  src: parcelVideo,
  poster: parcelPoster,
  glow: '#5e2340',
  description: 'The June’s Parcel app on a phone, from adding a parcel through marking one as received with a photo to filtering, searching and saving a backup.',
  steps: [
    { at: 0, title: 'Add a parcel' },
    { at: 7.4, title: 'See it in the list' },
    { at: 10.2, title: 'Open a parcel' },
    { at: 11.8, title: 'Mark it as received' },
    { at: 14.3, title: 'Keep an arrival photo' },
    { at: 17.9, title: 'Filter the list' },
    { at: 24.2, title: 'Search by name' },
    { at: 28.6, title: 'Save a backup' },
  ],
};
