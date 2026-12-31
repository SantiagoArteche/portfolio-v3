import { AboutMe } from "../aboutMe/AboutMe";
import { Age } from "../age/Age";
import { ProjectsGrid } from "../projectsGrid/ProjectsGrid";
import { Github } from "../github/Github";
import { Linkedin } from "../linkedin/Linkedin";
import { Tech } from "../tech/Tech";
import { Whatsapp } from "../whatsapp/Whatsapp";
import { Mail } from "../mail/Mail";
import { Weather } from "../weather/Weather";
import { EnglishLevel } from "../englishLevel/EnglishLevel";
import { Certificate } from "../certificate/Certificate";
import { Cv } from "../cv/Cv";
import { ChatBotInt, ChatBot } from "../chatBot";
import { LanguageContext } from "../../Context";
import { useContext } from "react";

export const Grid = () => {
  const { language } = useContext(LanguageContext);
  return (
    <>
      <main className="bento grid grid-cols-2 grid-rows-[auto_144px_130px_auto_155px_132px_auto_122px_118px] gap-grid tablet:grid-cols-12 tablet:grid-rows-[300px_minmax(174px,auto)_150px_128px] laptop:grid-rows-[320px_minmax(185px,auto)_155px_126px] desktop:grid-rows-[350px_minmax(210px,auto)_176px_136px]">
        <AboutMe language={language} />
        <ProjectsGrid language={language} />
        <Github />
        <Linkedin />
        <Tech />
        <Weather />
        <Age language={language} />
        <EnglishLevel language={language} />
        <Cv />
        <Certificate language={language} />
        <Mail />
        <Whatsapp />
        <ChatBot />
      </main>
      <ChatBotInt />
    </>
  );
};
