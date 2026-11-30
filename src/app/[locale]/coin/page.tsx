// free signals: https://194-242-56-10.sslip.io/m/gh
import { redirect } from 'next/navigation';

// Redirect /coin to markets page - coins require a symbol
export default function CoinPage() {
  redirect('/markets');
}
