import { Contact } from '@/features/contact/contact';
import { Opening } from '@/features/opening/opening';
import { Replay } from '@/features/opening/replay';
import { Street } from '@/features/street/street';
import { PersonData } from './person-data';
import { page } from '@/ui/shared.css';

export default function Home() {
  return (
    <>
      <PersonData />
      <Opening />
      <Street last={<Replay />} />
      <div className={page}><Contact /></div>
    </>
  );
}
