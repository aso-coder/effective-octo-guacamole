import { useLocation } from 'react-router-dom';
import InstagramButton from './InstagramButton';
import WhatsAppButton from './WhatsAppButton';

export default function SocialFloating() {
  const { pathname } = useLocation();
  const show = pathname === '/' || pathname === '/contact';
  if (!show) return null;
  return (
    <>
      <InstagramButton />
      <WhatsAppButton />
    </>
  );
}