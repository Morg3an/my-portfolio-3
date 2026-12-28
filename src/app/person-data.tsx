import { jsonForScript, person } from '@/content/person';

/** Data, not a script: browsers don't run this type. Only our own fixed text goes in. */
export const PersonData = () => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonForScript(person) }} />;
