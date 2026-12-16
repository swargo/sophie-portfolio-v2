import { PageTone } from "@/components/atoms/PageTone";
import { SiteFooter } from "@/components/organisms/SiteFooter";
import { SiteHeader } from "@/components/organisms/SiteHeader";
import { SiteTemplate } from "@/components/templates/SiteTemplate";
import { recruiters } from "@/content/recruiters";

export default function RecruitersLayout({
  children,
}: LayoutProps<"/recruiters">) {
  return (
    // Every page in this section uses the light tone.
    <div data-tone="light">
      <PageTone tone="light" />
      <SiteTemplate
        header={
          <SiteHeader
            brand={{ ...recruiters.brand, href: "/recruiters" }}
            items={[
              { label: "Work", href: "/recruiters#work" },
              { label: "Experience", href: "/recruiters#experience" },
            ]}
          />
        }
        footer={
          <SiteFooter
            name={recruiters.brand.name}
            crossLink={recruiters.footer.crossLink}
            homeLink={recruiters.footer.homeLink}
          />
        }
      >
        {children}
      </SiteTemplate>
    </div>
  );
}
