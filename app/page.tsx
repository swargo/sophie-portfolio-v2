import {
  AudienceSplit,
  type AudienceOption,
} from "@/components/organisms/AudienceSplit";
import { SplashTemplate } from "@/components/templates/SplashTemplate";

const audiences = [
  {
    href: "/recruiters",
    label: "Recruiters",
    description: "UX engineering work, for recruiters and hiring managers",
    tone: "light",
    arrow: "right",
  },
  {
    href: "/clients",
    label: "Clients",
    description: "websites I design and build for freelance clients",
    tone: "dark",
    arrow: "left",
  },
] as const satisfies readonly [AudienceOption, AudienceOption];

export default function Home() {
  return (
    <SplashTemplate heading="Sophie Wargo, UX Engineer">
      <AudienceSplit label="Choose your path" options={audiences} />
    </SplashTemplate>
  );
}
