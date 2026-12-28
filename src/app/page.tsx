import { Contact } from '@/features/contact/contact';
import { Street } from '@/features/street/street';
import { page } from '@/ui/shared.css';

export default function Home() {
  return (
    <div className={page}>
      <Street />
      <Contact />
    </div>
  );
}
