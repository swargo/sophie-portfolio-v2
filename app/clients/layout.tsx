import { PageTone } from "@/components/atoms/PageTone";
import { SiteFooter } from "@/components/organisms/SiteFooter";
import { SiteHeader } from "@/components/organisms/SiteHeader";
import { SiteTemplate } from "@/components/templates/SiteTemplate";
import { clients } from "@/content/clients";

export default function ClientsLayout({ children }: LayoutProps<"/clients">) {
  return (
    // Every page in this section uses the dark tone.
    <div data-tone="dark">
      <PageTone tone="dark" />
      <SiteTemplate
        header={
          <SiteHeader
            brand={{ ...clients.brand, href: "/clients" }}
            items={[
              { label: "Work", href: "/clients#work", collapsible: true },
              { label: "Process", href: "/clients#process", collapsible: true },
              { label: "Contact", href: "/clients/contact" },
            ]}
          />
        }
        footer={
          <SiteFooter
            name={clients.brand.name}
            crossLink={clients.footer.crossLink}
            homeLink={clients.footer.homeLink}
          />
        }
      >
        {children}
      </SiteTemplate>
    </div>
  );
}
