import { useTranslation } from "react-i18next";
import cvEn from "@/assets/cv/CV_M Rivan Sahronie.pdf";
import cvId from "@/assets/cv/CV_Muhamad Rivan Sahronie.pdf";

export const useCv = () =>
  useTranslation().i18n.language === "en"
    ? { href: cvEn, download: "CV_M_Rivan_Sahronie.pdf" }
    : { href: cvId, download: "CV_Muhamad_Rivan_Sahronie.pdf" };
