import { useEffect, useState } from "react"
import appwriteServive from '../appwrite/config.js'
import { Container, PostCard } from '../components'

export default function Home() {

    const [posts, setPosts] = useState([])
    useEffect(() => {
        appwriteServive.getPosts().then((posts) => {
            if (posts) {
                setPosts(posts.rows)
            }
        })
    }, [])
    if (posts.length === 0) {
        return (
            <div className="w-full py-8 mt-8 text-center">
                <Container>
                    <div className="flex flex-wrap" >
                        <div className="p-2 w-full">
                            <h1 className="text-2xl font-bold" >
                                No Posts
                            </h1>
                        </div>
                    </div>
                </Container>
            </div>
        )
    }
    return posts ? (
        <div className="w-full py-8">
            <Container>
                <div className="flex flex-wrap">
                    {posts.map((post) => {
                        return (
                            <div key={post.$id} className="p-2 w-1/4">
                                <PostCard {...post} />
                            </div>

                        )
                    })}
                </div>
            </Container>
        </div>
    ) : <p>No posts</p>
}