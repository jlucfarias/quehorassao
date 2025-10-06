import { Timer, Main } from "@/components/index";
import { useTranslations } from "next-intl";

const timeFormat = "hh:mm:ss";

export default function Home() {
  const currentDate = new Date();
  const t = useTranslations("pages.home");

  return (
    <article className="font-sans min-h-screen">
      <Main defaultDate={currentDate}>
        <h1 className="text-xl">{t("What time is it?")}</h1>
        <Timer defaultDate={currentDate} dateFormat={timeFormat} />
        <div className="absolute -bottom-0 w-full h-110 bg-inherit invert flex items-start justify-center">
          <div className="rotate-180 skew-x-30 -translate-y-5 -translate-x-5 -scale-x-100">
            <Timer defaultDate={currentDate} dateFormat={timeFormat} />
          </div>
        </div>
      </Main>
    </article>
  );
}
