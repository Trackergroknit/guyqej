// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { redirect } from 'next/navigation';

// Redirect /topic to topics list page
export default function TopicPage() {
  redirect('/topics');
}
