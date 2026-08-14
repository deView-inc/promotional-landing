import {CodeWindowHeader} from "./CodeWindowHeader";
import {CodeBody} from "./CodeBody";
import {ParticipantsPanel} from "./ParticipantsPanel";
import {cn} from "@/shared/lib/utils";


interface Props{
  className?: string
}
export const CodeWindow = ({className}: Props) => {
  return (
    <div className={cn("lg:animate-floaty", className)}>
      <div className="overflow-hidden rounded-2xl border border-border-strong bg-card shadow-[0_40px_90px_rgba(0,0,0,0.5)]">
        <CodeWindowHeader />

        <div className="grid grid-cols-1 md:grid-cols-[1fr_120px] lg:grid-cols-[1fr_140px]">
          <CodeBody />
          <ParticipantsPanel />
        </div>
      </div>
    </div>
  );
};