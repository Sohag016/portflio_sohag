"use client";

import { motion } from "framer-motion";
import {
  Award,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  Landmark,
  Medal,
  ScrollText,
  Tags,
  Star,
  UserRound,
} from "lucide-react";
import { educationList } from "@/data/portfolio";

export default function Education() {
  return (
    <section
      id="education"
      className="education-academic-bg relative isolate py-[50px] text-[#172B4D] overflow-hidden scroll-mt-24 lg:py-[72px]"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <div className="education-blue-glow absolute z-0 pointer-events-none" aria-hidden="true" />
      <div className="education-cyan-glow absolute z-0 pointer-events-none" aria-hidden="true" />
      <div className="education-dot-matrix absolute inset-0 z-0 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-[calc(100%-24px)] sm:w-[92%] lg:w-[78%] max-w-[1040px] overflow-x-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-10 text-center sm:mb-12"
        >
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DBEAFE] text-[#2563EB] shadow-sm sm:h-14 sm:w-14 sm:rounded-2xl">
              <GraduationCap className="h-6 w-6 sm:h-8 sm:w-8" strokeWidth={2.2} />
            </div>
            <h2
              className="text-[34px] leading-none font-black tracking-[-0.02em] text-[#172B4D] sm:text-[52px] lg:text-[58px]"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              My <span className="text-[#2563EB]">Education</span>
            </h2>
          </div>
          <p className="mx-auto mt-4 px-2 text-[13px] italic leading-[1.5] text-[#64748B] sm:mt-5 sm:text-[18px]">
            &quot;Education is not the learning of facts, but the training of the mind to think.&quot;
          </p>
        </motion.div>

        <div className="relative pl-[68px] sm:pl-[82px]">
          <div
            aria-hidden="true"
            className="absolute left-[20px] sm:left-[29px] top-[12px] bottom-[12px] w-[5px] rounded-full bg-[#050E36]"
          />

          {educationList.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
              className="relative mb-5 sm:mb-6 last:mb-0"
            >
              <div className="absolute z-10 -left-[68px] sm:-left-[82px] top-[38px] h-[44px] w-[44px] sm:h-[54px] sm:w-[54px] flex items-center justify-center">
                <span className="absolute inset-[2px] rounded-full border-[3px] border-[#FF8C00] bg-[#F8FAFC]" />
                <span
                  aria-hidden="true"
                  className="absolute -right-[8px] top-1/2 h-0 w-0 -translate-y-1/2 border-y-[7px] border-l-[10px] border-y-transparent border-l-[#FF8C00]"
                />
                <GraduationCap
                  className="relative h-[24px] w-[24px] text-[#050E36] sm:h-[29px] sm:w-[29px]"
                  strokeWidth={2.5}
                />
              </div>

              <article className="rounded-[16px] border border-[#DCE5F0] bg-white shadow-[0_5px_18px_rgba(20,45,78,0.12)] overflow-hidden">
                <header
                  className={`border-b px-4 py-3.5 text-white sm:px-5 sm:py-[14px] ${
                    index === 0
                      ? "bg-gradient-to-r from-[#0F2445] to-[#0A1931]"
                      : "bg-[#112D55]"
                  }`}
                >
                  <span className="mb-1.5 flex items-center gap-2 text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.16em] text-[#D9E7F7]">
                    {index === 0 ? (
                      <span aria-hidden="true" className="text-[11px]">◎</span>
                    ) : (
                      <Star className="h-3 w-3 fill-[#EAB308] text-[#EAB308]" />
                    )}
                    {edu.badge}
                  </span>
                  <h3 className="text-[16px] leading-[1.12] font-extrabold sm:text-[18px] lg:text-[20px]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 flex items-start gap-1.5 text-[9px] leading-tight text-[#D7E4F3] sm:text-[11px]">
                    <Landmark className="mt-px h-3 w-3 shrink-0" />
                    <span>{edu.institution}</span>
                  </p>
                </header>

                <div className="grid grid-cols-2 divide-x divide-[#DCE5F0] border-b border-[#DCE5F0] bg-white">
                  <div className="min-w-0 px-3 py-2.5 sm:px-5 sm:py-3">
                    <p className="flex items-center gap-1.5 text-[7px] font-bold uppercase tracking-[0.11em] text-[#475569] sm:text-[9px]">
                      {index === 0 ? (
                        <UserRound className="h-3 w-3 shrink-0" />
                      ) : (
                        <Medal className="h-3 w-3 shrink-0" />
                      )}
                      {edu.gradeLabel}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      <p className="text-[20px] leading-none font-black text-[#2563EB] sm:text-[26px]">
                        {edu.grade}{" "}
                        <span className="text-[9px] font-semibold text-[#475569] sm:text-[11px]">
                          {edu.gradeMax}
                        </span>
                      </p>
                      {index === 1 && (
                        <span className="rounded-full border border-[#F1D49A] bg-[#FFF9E8] px-2 py-1 text-[7px] font-bold text-[#8A6516]">
                          Perfect Score • Golden GPA
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="min-w-0 px-3 py-2.5 sm:px-5 sm:py-3">
                    <p className="flex items-center gap-1.5 text-[7px] font-bold uppercase tracking-[0.11em] text-[#475569] sm:text-[9px]">
                      <CalendarDays className="h-3 w-3 shrink-0" />
                      Academic Session
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      <p className="text-[16px] leading-none font-extrabold text-[#142D4E] sm:text-[20px]">
                        {edu.period.replace(" - ", " – ")}
                      </p>
                      {index === 0 && (
                        <span className="rounded-full border border-[#DCE5F0] bg-[#F8FAFD] px-2 py-1 text-[7px] font-bold text-[#475569]">
                          4 Years • Full-Time
                        </span>
                      )}
                      {index === 1 && (
                        <span className="rounded-full border border-[#DCE5F0] bg-[#F8FAFD] px-2 py-1 text-[7px] font-bold text-[#475569]">
                          Science Stream
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="px-3.5 py-2.5 sm:px-5 sm:py-3">
                  <h4 className="mb-1.5 flex items-center gap-1.5 text-[7px] font-black uppercase tracking-[0.13em] text-[#475569] sm:text-[8px]">
                    <Tags className="h-3 w-3" />
                    {edu.specializationLabel}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.specializations.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-full border border-[#DCE8F6] bg-[#EEF4FB] px-2.5 py-1 text-[7px] font-bold leading-none text-[#334E68] sm:text-[9px]"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  {edu.thesis && (
                    <div className="mt-2.5 rounded-[8px] border border-[#DCE5F0] border-l-4 border-l-[#2563EB] bg-[#F0F7FF] px-3 py-2.5">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <p className="flex items-center gap-1.5 text-[7px] font-black uppercase tracking-[0.11em] text-[#142D4E] sm:text-[8px]">
                          <ScrollText className="h-3 w-3" />
                          Final Year Thesis
                        </p>
                        <span className="max-w-full self-start rounded-full bg-[#142D4E] px-2 py-1 text-[6px] font-bold leading-[1.3] text-white sm:text-[7px]">
                          <Star className="mr-1 inline h-2.5 w-2.5 fill-[#EAB308] text-[#EAB308]" />
                          {edu.thesis.status}
                        </span>
                      </div>
                      <h5 className="mt-1.5 text-[9px] leading-[1.28] font-extrabold text-[#172B4D] sm:text-[11px]">
                        {edu.thesis.title}
                      </h5>
                      <p className="mt-1 text-[7px] leading-[1.45] font-medium text-[#475569] sm:text-[9px]">
                        {edu.thesis.description}
                      </p>
                    </div>
                  )}

                  {edu.achievement && (
                    <div className="mt-2.5 flex items-start gap-2 rounded-[8px] border border-[#F1E3BC] bg-[#FFF9E8] px-3 py-2.5">
                      <Award className="h-3.5 w-3.5 shrink-0 text-[#D6A943]" />
                      <p className="text-[8px] leading-[1.45] font-semibold text-[#475569] sm:text-[10px]">
                        {edu.achievement}
                      </p>
                    </div>
                  )}
                </div>

                <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EDF1F6] bg-[#FBFCFE] px-3.5 py-2 sm:min-h-[30px] sm:flex-nowrap sm:px-5 sm:py-0">
                  <span className="flex items-center gap-1.5 text-[7px] font-bold uppercase tracking-[0.1em] text-[#475569] sm:text-[8px]">
                    <CheckCircle2 className="h-3 w-3" />
                    Credential Verified
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full border border-[#DCE5F0] bg-[#F8FCFA] px-2 py-1 text-[6px] font-bold uppercase tracking-[0.06em] text-[#475569] sm:text-[7px]">
                    Verified Credential • Active
                    <span className="h-2 w-2 rounded-full bg-[#10B981] shadow-[0_0_6px_rgba(16,185,129,0.55)]" />
                  </span>
                </footer>
              </article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
