import GlobalApi from "../../utils/GlobalApi";
import Button from "../constants/ui/Button";
import Heading from "../constants/ui/Heading";
import { useState } from "react";
import type { Curriculum, CurriculumPdf } from "../../utils/types";
import { useEffect } from "react";

const Experiences = () => {
    const [curriculum, setCurriculum] = useState<Curriculum | null>(null);
    const [curriculumPdf, setCurriculumPdf] = useState<CurriculumPdf | null>(null);

    useEffect(() => {
        GlobalApi.getCurriculum().then((data) => {
            setCurriculum(data.curricula[0]);
        });
        GlobalApi.getCurriculumPdf().then((data) => {
            setCurriculumPdf(data.curriculumPdfs[0].cvFile);
        });
    }, []);

    const handleDownloadCV = () => {
        const link = document.createElement('a');
        link.href = curriculumPdf?.url ?? '';
        link.download = curriculumPdf?.fileName ?? '';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <section className="max-w-5xl mx-auto px-6 py-8 flex flex-col gap-4 items-center">
            <Heading title="Le mie esperienze" as="h2" />
            <p className="text-base leading-relaxed font-lato font-light text-zinc-300 max-w-2xl mb-6">
                {curriculum?.experience}
            </p>

            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Premi</h3>
            <div dangerouslySetInnerHTML={{ __html: curriculum?.prizes?.html ?? '' }} className="font-light text-zinc-200 leading-relaxed mb-6 [&_p]:mb-1" />

            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Formazione</h3>
            <div dangerouslySetInnerHTML={{ __html: curriculum?.studies?.html ?? '' }} className="font-light text-zinc-200 leading-relaxed mb-6 [&_p]:mb-1" />
            <Button icon="download" onClick={handleDownloadCV}>Scarica Curriculum</Button>
        </section>
    );
  };
  
  export default Experiences;

