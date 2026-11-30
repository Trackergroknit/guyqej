// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { redirect } from 'next/navigation';

// Redirect /category to topics page
export default function CategoryPage() {
  redirect('/topics');
}
