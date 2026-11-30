// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { redirect } from 'next/navigation';

// Redirect /source to sources list page
export default function SourcePage() {
  redirect('/sources');
}
