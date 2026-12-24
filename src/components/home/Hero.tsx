import Arcs from "@/components/ui/Arcs";
import { ButtonLink, Wrap } from "@/components/ui/primitives";
import PaperStacks, { type StackPaper } from "@/components/ui/PaperStacks";

export default function Hero({ papers }: { papers: StackPaper[] }) {
  return (
    <section className="ru-dark relative overflow-hidden bg-ru-navy text-white">
      <Arcs className="-left-[16rem] -top-[14rem] size-[46rem] text-ru-navy-deep/45 lg:-left-[15rem] lg:-top-[20rem] lg:size-[74rem]" />
      <Wrap className="relative grid items-end gap-x-16 gap-y-16 pb-14 pt-14 sm:pt-20 lg:min-h-[calc(100svh-7.25rem)] lg:grid-cols-12 lg:pb-16 lg:pt-16">
        <div className={papers.length ? "self-center lg:col-span-7" : "self-center lg:col-span-9"}>
          <h1 className="ru-h1">
            <span className="block whitespace-nowrap">Empowering Minds.</span>
            <span className="block whitespace-nowrap">Advancing Research.</span>
            <span className="block whitespace-nowrap">Shaping Tomorrow.</span>
          </h1>
          <p className="ru-lead mt-8 max-w-[34rem] text-white/80">
            Building a global academic community through research education,
            scientific collaboration, innovation, and professional mentorship.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/allpapers" tone="light">
              Explore Research
            </ButtonLink>
            <ButtonLink href="/team-members" tone="outline-light">
              Meet Our Scholars
            </ButtonLink>
          </div>
        </div>
        {papers.length > 0 && (
          <div className="[container-type:inline-size] lg:col-span-5">
            <PaperStacks papers={papers} />
          </div>
        )}
      </Wrap>
    </section>
  );
}
