import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ScrollTypography3D from "@/components/animation/ScrollTypography3D";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type AboutTwoVoiceStatementProps = {
  monogram?: string;
  label?: string;
  text?: string;
  words?: string[];
  serifWords?: string[];
  markerColor?: string;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_WORDS = ["DAANVISUALS", "VIDEO", "FOTO", "FPV DRONE"];

const AboutTwoVoiceStatement = ({
  monogram = "DV",
  label = "Over Daan",
  text = "IK VERTAAL JOUW VERHAAL NAAR BEELDEN DIE BLIJVEN HANGEN.",
  words = DEFAULT_WORDS,
  serifWords = ["verhaal", "beelden"],
  ariaLabel,
  className,
}: AboutTwoVoiceStatementProps) => {
  return (
    <ScrollTypography3D
      monogram={monogram}
      label={label}
      words={words}
      caption={text}
      serifWords={serifWords}
      ariaLabel={ariaLabel ?? label ?? "Over Daan"}
      className={cn(className)}
    />
  );
};

export default AboutTwoVoiceStatement;
