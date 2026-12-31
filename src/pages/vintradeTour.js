import video from '../assets/vintrade-tour.mp4';
import poster from '../assets/vintrade-tour.webp';

// How a student buys and sells in VINTRADE, recorded from the app with made-up
// people and drawn products. at is the second in the video where a step starts.
const vintradeTour = {
  src: video,
  poster,
  glow: '#5a4a14',
  heading: 'How a student uses VINTRADE',
  description: 'The VINTRADE app on a phone, from joining with a UTHM email to buying a guitar and selling a desk fan.',
  steps: [
    { at: 0, title: 'Join with a UTHM email', text: 'Only people with a UTHM email can register, and they confirm it first.' },
    { at: 8.7, title: 'Browse the feed', text: 'Students look through categories or search for an item by name.' },
    { at: 14.6, title: 'Save a find', text: 'A tap on the heart keeps an item in the Saved list.' },
    { at: 19.1, title: 'See the details', text: 'Each item shows its price, condition, meeting place and seller.' },
    { at: 23, title: 'Chat with the seller', text: 'Buyers ask questions and agree on where to meet.' },
    { at: 29, title: 'Pay in the app', text: 'Buyers pay online, then the item is marked as sold.' },
    { at: 35, title: 'Sell an item', text: 'A photo, a price and a few details are enough to post a listing.' },
    { at: 45.6, title: 'Check the profile', text: 'Students see their own listings and can edit them.' },
  ],
};

export default vintradeTour;
