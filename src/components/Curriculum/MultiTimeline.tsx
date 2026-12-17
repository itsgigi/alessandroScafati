import { useEffect, useState } from "react";
import GlobalApi from "../../utils/GlobalApi";
import type { Experience } from "../../utils/types";
import Timeline from "./Timeline";

const MultiTimeline = () => {
  const [experiences, setExperiences] = useState<Experience | null>(null);

  useEffect(() => {
    GlobalApi.getExperiences().then((data) => {
      setExperiences(data.experiences[0]);
    });
  }, []);

  if (!experiences) {
    return (
      <section className="max-w-6xl mx-auto px-6">
        <div className="text-center py-20">
          <p className="text-gold">Caricamento esperienze...</p>
        </div>
      </section>
    );
  }

  return (
    <div className="mt-10 md:mt-16">
      <Timeline title="Teatro" entries={experiences.teather} />
      <Timeline title="Cinema" entries={experiences.cinema} />
      <Timeline title="Televisione" entries={experiences.television} />
      <Timeline title="Pubblicità" entries={experiences.advertise} />
      <Timeline title="Videoclip" entries={experiences.videoclip} />
      <Timeline title="Doppiaggio" entries={experiences.dubbing} />
      <Timeline title="Web" entries={experiences.web} />
    </div>
  );
};

export default MultiTimeline;

