import { createFileRoute, notFound } from '@tanstack/react-router'

import { findWorkItem, workHead, WorkNotFound, WorkPage } from '#/components/site/work-page'

export const Route = createFileRoute('/projects/$slug')({
  loader: ({ params }) => {
    const found = findWorkItem('projects', params.slug)
    if (!found) throw notFound()
    return found
  },
  head: ({ loaderData }) => workHead('projects', loaderData?.index),
  component: () => <WorkPage kind="projects" index={Route.useLoaderData().index} />,
  notFoundComponent: () => <WorkNotFound kind="projects" />,
})
