import { DateRange } from "@/components/ui/date-range";
import { Section } from "@/components/ui/section";
import { TagList } from "@/components/ui/tag-list";
import { RESUME_DATA } from "@/data/resume-data";
import { SITE_URL } from "@/lib/site";
import { Header } from "./components/header";
import { Projects } from "./components/projects";

const bodyText =
  "text-pretty text-sm leading-relaxed text-body print:text-[10px] print:leading-snug";
const itemTitle =
  "text-[15px] font-semibold leading-snug print:text-[11px] print:leading-tight";

export default function ResumePage() {
  const data = RESUME_DATA;
  const current = data.work.find(({ end }) => end === null);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: SITE_URL,
    mainEntity: {
      "@type": "Person",
      name: data.name,
      alternateName: data.nameEn,
      description: data.headline,
      worksFor: current && { "@type": "Organization", name: current.company },
      alumniOf: data.education.map(({ school }) => ({
        "@type": "EducationalOrganization",
        name: school,
      })),
      knowsAbout: data.skills,
    },
  };

  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
      <main className="mx-auto w-full max-w-3xl space-y-10 px-5 py-10 md:py-16 print:max-w-none print:space-y-3 print:p-0">
        <Header />

        <Section title="소개" titleId="summary">
          {data.summary.map((paragraph) => (
            <p key={paragraph} className={bodyText}>
              {paragraph}
            </p>
          ))}
        </Section>

        <Section title="경력" titleId="work">
          <div className="space-y-6 print:space-y-1.5">
            {data.work.map((job) => (
              <article
                key={job.start}
                className="space-y-1 print:break-inside-avoid print:space-y-0"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h3 className={itemTitle}>
                    {job.company}{" "}
                    <span className="font-normal text-body">
                      {job.position}
                    </span>
                  </h3>
                  <DateRange start={job.start} end={job.end} />
                </div>
                <p className="text-sm print:text-[10px] print:leading-snug">
                  {job.role}
                </p>
                <p className={bodyText}>{job.description}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section title="프로젝트" titleId="projects">
          <Projects projects={data.projects} />
        </Section>

        <Section title="자격증" titleId="certifications">
          <dl className="space-y-3 print:space-y-1">
            {data.certifications.map(({ name, items }) => (
              <div
                key={name}
                className="gap-x-4 sm:grid sm:grid-cols-[13rem_1fr] print:grid print:grid-cols-[10rem_1fr]"
              >
                <dt className={itemTitle}>{name}</dt>
                <dd className={bodyText}>{items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
          <p className="text-[13px] text-muted-foreground print:text-[9.5px]">
            {data.certificationNote}
          </p>
        </Section>

        <Section title="보유 기술" titleId="skills">
          <TagList tags={data.skills} label="보유 기술" variant="skills" />
        </Section>

        <Section title="학력" titleId="education">
          {data.education.map(({ school, degree, start, end }) => (
            <div
              key={school}
              className="flex flex-wrap items-baseline justify-between gap-x-3"
            >
              <h3 className={itemTitle}>
                {school} <span className="font-normal text-body">{degree}</span>
              </h3>
              <DateRange start={start} end={end} />
            </div>
          ))}
        </Section>

        <Section title="활동" titleId="activities">
          {data.activities.map(({ title, description }) => (
            <div key={title} className="space-y-1 print:space-y-0">
              <h3 className={itemTitle}>{title}</h3>
              <p className={bodyText}>{description}</p>
            </div>
          ))}
        </Section>
      </main>
    </>
  );
}
