import PostClient from './PostClient'

type Props = { params: { id: string } }

export default function BlogPostPage({ params }: Props) {
  const { id } = params
  return <PostClient id={id} />
}
