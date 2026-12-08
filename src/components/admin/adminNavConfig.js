import {
  LayoutDashboard,
  Briefcase,
  Receipt,
  Wallet,
  Users,
  FolderKanban,
  FileText,
  Inbox,
  Terminal,
  Sliders,
} from "lucide-react";

/**
 * Centralized Admin CMS & ERP Navigation Configuration
 */
export function buildAdminNavSections({
  activeProjectsCount = 0,
  quotationsCount = 0,
  pendingFinancesCount = 0,
  clientsCount = 0,
  projectsCount = 0,
  postsCount = 0,
  unreadMessagesCount = 0,
  logsCount = 0,
}) {
  return [
    {
      title: "OVERVIEW & ERP",
      items: [
        {
          id: "overview",
          label: "Dashboard",
          icon: LayoutDashboard,
          badge: null,
        },
        {
          id: "tracker",
          label: "Active Projects",
          icon: Briefcase,
          badge: activeProjectsCount,
        },
        {
          id: "quotations",
          label: "Quotations",
          icon: Receipt,
          badge: quotationsCount,
        },
        {
          id: "finance",
          label: "Finance Ledger",
          icon: Wallet,
          badge: pendingFinancesCount || null,
          hasPulse: pendingFinancesCount > 0,
        },
        {
          id: "clients",
          label: "Clients & CRM",
          icon: Users,
          badge: clientsCount,
        },
      ],
    },
    {
      title: "CONTENT ENGINE",
      items: [
        {
          id: "projects",
          label: "Projects & Systems",
          icon: FolderKanban,
          badge: projectsCount,
        },
        {
          id: "articles",
          label: "Field Notes CMS",
          icon: FileText,
          badge: postsCount,
        },
        {
          id: "messages",
          label: "Inbox & Leads",
          icon: Inbox,
          badge: unreadMessagesCount > 0 ? unreadMessagesCount : null,
          hasPulse: unreadMessagesCount > 0,
        },
      ],
    },
    {
      title: "SYSTEM",
      items: [
        {
          id: "logs",
          label: "Telemetry & Audit",
          icon: Terminal,
          badge: logsCount,
        },
        {
          id: "settings",
          label: "Site Settings",
          icon: Sliders,
          badge: null,
        },
      ],
    },
  ];
}

export const ADMIN_TAB_META = {
  overview: {
    section: "Overview",
    title: "Dashboard",
    ctaLabel: "Quick Create",
    ctaActionKey: "quick",
  },
  tracker: {
    section: "ERP",
    title: "Active Projects",
    ctaLabel: "Track Project",
    ctaActionKey: "tracker",
  },
  quotations: {
    section: "ERP",
    title: "Quotations",
    ctaLabel: "New Quote",
    ctaActionKey: "quotations",
  },
  finance: {
    section: "ERP",
    title: "Finance Ledger",
    ctaLabel: "Log Entry",
    ctaActionKey: "finance",
  },
  clients: {
    section: "ERP",
    title: "Clients & CRM",
    ctaLabel: "Add Client",
    ctaActionKey: "clients",
  },
  projects: {
    section: "Content Engine",
    title: "Projects & Systems",
    ctaLabel: "New Project",
    ctaActionKey: "projects",
  },
  articles: {
    section: "Content Engine",
    title: "Field Notes CMS",
    ctaLabel: "New Article",
    ctaActionKey: "articles",
  },
  messages: {
    section: "Content Engine",
    title: "Inbox & Leads",
    ctaLabel: "New Quote",
    ctaActionKey: "quotations",
  },
  logs: {
    section: "System",
    title: "Telemetry & Audit",
    ctaLabel: "New Project",
    ctaActionKey: "projects",
  },
  settings: {
    section: "System",
    title: "Site Settings",
    ctaLabel: "New Project",
    ctaActionKey: "projects",
  },
};
