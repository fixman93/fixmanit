import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Types } from "mongoose";
import { requireAdminPage } from "@/lib/auth/dal";
import { connectDb } from "@/lib/db";
import { deleteProject } from "@/actions/admin/projects";
import { toProjectData } from "@/data/projects";
import type { ProjectData } from "@/content/types";
import { Project } from "@/models/Project";
import { AdminPage } from "@/components/admin/ui";
import { ProjectForm } from "@/components/admin/project-form";
import { ConfirmSubmit } from "@/components/admin/confirm-submit";

export const metadata: Metadata = { title: "Edit project" };

const emptyTr = {
  title: "",
  tagline: "",
  summary: "",
  category: "",
  challenge: [],
  approach: [],
  features: [],
  outcome: [],
  seoTitle: "",
  seoDescription: "",
};

export default async function ProjectEditPage({ params }: PageProps<"/admin/projects/[id]">) {
  await requireAdminPage("editor");
  const { id } = await params;
  let project: ProjectData;
  if (id === "new") {
    project = {
      slug: "",
      status: "draft",
      featured: false,
      order: 10,
      industries: [],
      services: [],
      technologies: [],
      websiteUrl: "",
      coverImage: "",
      translations: { en: { ...emptyTr }, sl: { ...emptyTr } },
    };
  } else {
    if (!Types.ObjectId.isValid(id)) notFound();
    await connectDb();
    const doc = await Project.findById(id).lean();
    if (!doc) notFound();
    project = toProjectData(doc as unknown as Parameters<typeof toProjectData>[0]);
  }
  return (
    <AdminPage
      title={id === "new" ? "New project" : project.translations.en.title || project.slug}
      actions={
        project.id ? (
          <div className="flex items-center gap-4">
            {project.status === "published" ? (
              <a
                href={`/en/projects/${project.slug}`}
                target="_blank"
                rel="noopener"
                className="text-accent text-sm font-medium hover:underline"
              >
                View live
              </a>
            ) : null}
            <form action={deleteProject}>
              <input type="hidden" name="id" value={project.id} />
              <ConfirmSubmit
                message="Delete this project?"
                className="text-danger text-sm font-medium hover:underline"
              >
                Delete
              </ConfirmSubmit>
            </form>
          </div>
        ) : null
      }
    >
      <ProjectForm project={project} />
    </AdminPage>
  );
}
