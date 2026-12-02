import { createFileRoute, notFound } from '@tanstack/react-router'

import { findWorkItem, workHead, WorkNotFound, WorkPage } from '#/components/site/work-page'

export const Route = createFileRoute('/research/$slug')({
  loader: ({ params }) => {
    const found = findWorkItem('research', params.slug)
    if (!found) throw notFound()
    return found
  },
  head: ({ loaderData }) => workHead('research', loaderData?.index),
  component: () => <WorkPage kind="research" index={Route.useLoaderData().index} />,
  notFoundComponent: () => <WorkNotFound kind="research" />,
})
