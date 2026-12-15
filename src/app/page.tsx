import { Experience } from "@/components/Experience";
import { About, TopPicks } from "@/components/Sections";
import { Resume } from "@/components/Resume";
import { Journey } from "@/components/Journey";
import { Originals } from "@/components/Originals";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contacts";

/** Server component: sections render on the server, the client shell only orders them. */
export default function Page() {
  return (
    <Experience
      sections={{
        about: <About />,
        originals: <Originals />,
        picks: <TopPicks />,
        journey: <Journey />,
        skills: <Skills />,
        resume: <Resume />,
        contact: <Contact />,
      }}
    />

  );
}
