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
      <main className="bento">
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
