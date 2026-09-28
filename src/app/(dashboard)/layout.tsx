import { Suspense } from "react";

import { EditTaskModal } from "@/features/tasks/components/edit-task-modal";
import { CreateWorkspaceModal } from "@/features/workspaces/components/create-workspace-modal";
import { CreateProjectModal } from "@/features/projects/components/create-project-modal";
import { CreateTaskModal } from "@/features/tasks/components/create-task-modal";

import { Navbar } from "@/components/navbar";
import { Sidebar } from "@/components/sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({
  children,
}: DashboardLayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      <Suspense fallback={null}>
        <CreateWorkspaceModal />
        <CreateProjectModal />
        <CreateTaskModal />
        <EditTaskModal />
      </Suspense>
      <div className="flex min-h-screen w-full">
        {/* Desktop Sidebar */}
        <div className="fixed inset-y-0 left-0 z-40 hidden w-66 lg:block">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="w-full lg:pl-66">
          <div className="mx-auto flex min-h-screen max-w-screen-2xl flex-col">
            <Navbar />

            <main className="flex flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8">
              {children}
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
