import type { Metadata } from "next";
import Link from "next/link";
import { requireAdminPage } from "@/lib/auth/dal";
import { connectDb } from "@/lib/db";
import { importDefaultProjects } from "@/actions/admin/projects";
import { Project } from "@/models/Project";
import { AdminPage, Table, Td, Th, EmptyState } from "@/components/admin/ui";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Projects" };

export default async function ProjectsAdminPage({ searchParams }: PageProps<"/admin/projects">) {
  await requireAdminPage("editor");
  const sp = await searchParams;
  await connectDb();
  const projects = await Project.find().sort({ order: 1, createdAt: 1 }).lean();
  return (
    <AdminPage
      title="Projects"
      description="Case studies shown on /projects. Until projects exist here, the built-in defaults are shown publicly."
      actions={
        <>
          <form action={importDefaultProjects}>
            <button
              type="submit"
              className="border-line-strong hover:bg-surface-2 h-9 rounded-full border px-3.5 text-sm font-semibold"
            >
              Import default projects
            </button>
          </form>
          <ButtonLink href="/admin/projects/new" size="sm">
            New project
          </ButtonLink>
        </>
      }
    >
      {sp.imported ? (
        <p role="status" className="bg-success/10 text-success mb-4 rounded-xl px-4 py-3 text-sm">
          Default projects imported (existing slugs were kept).
        </p>
      ) : null}
      {projects.length ? (
        <Table>
          <thead>
            <tr>
              <Th>Project</Th>
              <Th>Slug</Th>
              <Th>Status</Th>
              <Th>Featured</Th>
              <Th>Order</Th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={String(p._id)}>
                <Td>
                  <Link
                    href={`/admin/projects/${p._id}`}
                    className="text-ink hover:text-accent font-semibold"
                  >
                    {p.translations?.en?.title || p.slug}
                  </Link>
                </Td>
                <Td>/{p.slug}</Td>
                <Td>
                  {p.status === "published" ? (
                    <Badge tone="success">Published</Badge>
                  ) : (
                    <Badge>Draft</Badge>
                  )}
                </Td>
                <Td>{p.featured ? "Yes" : "—"}</Td>
                <Td>{p.order}</Td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <EmptyState>
          No projects in the database yet. Import the defaults (FixmanHR, Foodnesi) to edit them.
        </EmptyState>
      )}
    </AdminPage>
  );
}
