import { useState } from "react";
import { LayoutDashboard, FolderOpen, FileText, CheckSquare, Settings, LogOut, ChevronDown, Plus } from "lucide-react";
import { AddProjectDialog } from "@/components/project/AddProjectDialog";
import { NavLink } from "@/components/NavLink";
import { useNavigate } from "react-router-dom";
import { CavoLogo } from "@/components/CavoLogo";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const navItemsBefore = [
{ title: "Dashboard", url: "/dashboard", icon: LayoutDashboard }];

const navItemsAfter = [
{ title: "Reports", url: "/reports", icon: FileText, badgeKey: "reports_count" },
{ title: "Tasks", url: "/tasks", icon: CheckSquare, badgeKey: "tasks_count" }];


export function AppSidebar() {
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const displayName = user?.user_metadata?.full_name || user?.email?.split("@")[0] || "User";
  const email = user?.email || "";

  const { data: counts } = useQuery({
    queryKey: ["sidebar-counts", user?.id],
    queryFn: async () => {
      const [tasksRes, reportsRes, projectsRes] = await Promise.all([
      supabase.from("tasks").select("*", { count: "exact", head: true }).eq("status", "todo"),
      supabase.from("reports").select("*", { count: "exact", head: true }).eq("sent_to_client", true),
      supabase.from("projects").select("*", { count: "exact", head: true })]
      );
      return {
        tasks_count: tasksRes.count || 0,
        reports_count: reportsRes.count || 0,
        projects_count: projectsRes.count || 0
      };
    },
    enabled: !!user
  });

  const { data: projects } = useQuery({
    queryKey: ["sidebar-projects", user?.id],
    queryFn: async () => {
      const { data } = await supabase.from("projects").select("id, client_name").order("client_name");
      return data || [];
    },
    enabled: !!user
  });

  const isProjectsActive = window.location.pathname.startsWith("/projects");

  return (
    <>
    <AddProjectDialog open={addDialogOpen} onOpenChange={setAddDialogOpen} />
    <aside className="w-56 text-white flex flex-col shrink-0 h-screen sticky top-0 overflow-hidden bg-[#1c1042]">
      {/* Logo */}
      <div className="h-14 flex items-center px-5 border-b border-white/[0.06] shrink-0">
        <CavoLogo variant="light" height={18} />
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-2 overflow-y-auto">
        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/30 px-2 mt-4 mb-2">
          Menu
        </p>
        <ul className="space-y-0.5">
          {navItemsBefore.map((item) =>
          <li key={item.title}>
              <NavLink
              to={item.url}
              className="flex items-center gap-3 px-3 py-2 rounded-md text-[13.5px] font-medium text-white/50 hover:bg-white/10 hover:text-white/90 transition-all duration-150"
              activeClassName="bg-coral/20 text-white font-semibold">
                <item.icon className={`h-[15px] w-[15px] stroke-[1.8] ${item.url === window.location.pathname ? 'stroke-coral' : 'stroke-white/40'}`} />
                <span>{item.title}</span>
              </NavLink>
            </li>
          )}

          {/* Projects dropdown */}
          <li>
            <button
              onClick={() => setProjectsOpen(!projectsOpen)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-[13.5px] font-medium transition-all duration-150 ${
                isProjectsActive ? "bg-coral/20 text-white font-semibold" : "text-white/50 hover:bg-white/10 hover:text-white/90"
              }`}
            >
              <FolderOpen className={`h-[15px] w-[15px] stroke-[1.8] ${isProjectsActive ? 'stroke-coral' : 'stroke-white/40'}`} />
              <span>Projects</span>
              <ChevronDown className={`ml-auto h-3.5 w-3.5 stroke-[2] transition-transform duration-200 ${projectsOpen ? "rotate-180" : ""} ${isProjectsActive ? "stroke-white/70" : "stroke-white/30"}`} />
            </button>
            {projectsOpen && (
              <ul className="mt-0.5 ml-[26px] pl-2.5 border-l border-white/[0.08] space-y-0.5">
                <li>
                  <NavLink
                    to="/projects"
                    end
                    className="flex items-center px-2.5 py-1.5 rounded-md text-[12.5px] font-medium text-white/40 hover:bg-white/10 hover:text-white/80 transition-all duration-150"
                    activeClassName="text-coral font-semibold"
                  >
                    All Projects
                  </NavLink>
                </li>
                {projects?.map((project) => (
                  <li key={project.id}>
                    <NavLink
                      to={`/project/${project.id}`}
                      className="flex items-center px-2.5 py-1.5 rounded-md text-[12.5px] font-medium text-white/40 hover:bg-white/10 hover:text-white/80 transition-all duration-150 truncate"
                      activeClassName="text-coral font-semibold"
                    >
                      {project.client_name}
                    </NavLink>
                  </li>
                ))}
                <li>
                  <button
                    onClick={() => setAddDialogOpen(true)}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[12.5px] font-medium text-coral/70 hover:bg-white/10 hover:text-coral transition-all duration-150 w-full"
                  >
                    <Plus className="h-3 w-3 stroke-[2.5]" /> Add project
                  </button>
                </li>
              </ul>
            )}
          </li>

          {navItemsAfter.map((item) =>
          <li key={item.title}>
              <NavLink
              to={item.url}
              className="flex items-center gap-3 px-3 py-2 rounded-md text-[13.5px] font-medium text-white/50 hover:bg-white/10 hover:text-white/90 transition-all duration-150"
              activeClassName="bg-coral/20 text-white font-semibold">
                <item.icon className={`h-[15px] w-[15px] stroke-[1.8] ${item.url === window.location.pathname ? 'stroke-coral' : 'stroke-white/40'}`} />
                <span>{item.title}</span>
                {item.badgeKey && counts?.[item.badgeKey as keyof typeof counts] > 0 &&
              <span className="ml-auto bg-coral/25 text-coral text-[10.5px] font-bold px-1.5 py-0.5 rounded-full">
                    {counts[item.badgeKey as keyof typeof counts]}
                  </span>
              }
              </NavLink>
            </li>
          )}
        </ul>

        <div className="h-px bg-white/[0.06] my-4 mx-2" />

        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/30 px-2 mb-2">
          Account
        </p>
        <NavLink
          to="/settings"
          className="flex items-center gap-3 px-3 py-2 rounded-md text-[13.5px] font-medium text-white/50 hover:bg-white/10 hover:text-white/90 transition-all duration-150"
          activeClassName="bg-coral/20 text-white font-semibold">

          <Settings className="h-[15px] w-[15px] stroke-[1.8] stroke-white/40" />
          <span>Settings</span>
        </NavLink>
      </nav>

      {/* Plan widget */}
      <div className="mx-3 mb-3 p-3 rounded-card bg-white/5 border border-white/10">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-semibold text-white/70">Starter plan</p>
          <span className="text-[10px] font-bold bg-coral/20 text-coral px-1.5 py-0.5 rounded-full uppercase">Starter</span>
        </div>
        <p className="text-[11px] text-white/40 mb-2">{counts?.projects_count || 0} of 3 projects used</p>
        <div className="h-1 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full bg-coral transition-all duration-500"
            style={{ width: `${Math.min((counts?.projects_count || 0) / 3 * 100, 100)}%` }} />

        </div>
        <button className="mt-3 text-[11.5px] font-medium text-coral hover:text-coral-light transition-colors text-left w-full">
          Upgrade plan
        </button>
      </div>

      {/* User widget */}
      <div className="border-t border-white/[0.06] p-3 flex items-center gap-3 cursor-pointer hover:bg-white/5 transition-colors group">
        <div className="h-[30px] w-[30px] rounded-full bg-coral flex items-center justify-center text-xs font-bold text-white shrink-0">
          {displayName.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[13px] font-semibold text-white/85 truncate">{displayName}</p>
          <p className="text-[11px] text-white/30 truncate">{email}</p>
        </div>
        <button onClick={signOut} className="text-white/30 group-hover:text-white/50 transition-colors" title="Sign out">
          <LogOut className="h-[14px] w-[14px] stroke-[1.8]" />
        </button>
      </div>
    </aside>
    </>);

}