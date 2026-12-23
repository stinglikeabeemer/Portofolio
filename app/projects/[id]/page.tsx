import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { portfolioData, findProjectById } from "@/data/portfolio";
import { ProjectDetailView } from "@/components/ProjectDetailView";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const sideWithDetail = portfolioData.sideProjects.filter((side) => side.detail);
  return [...portfolioData.projects, ...sideWithDetail].map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = findProjectById(id);

  if (!project) {
    return {
      title: { absolute: "Galih" },
    };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { id } = await params;
  const project = findProjectById(id);

  if (!project) {
    notFound();
  }

  return <ProjectDetailView project={project} />;
}

