import { useEffect, useState } from "react"
import { Container, PostForm } from "../components"
import { useNavigate, useParams } from "react-router-dom"
import appwriteService from '../appwrite/config.js'

export default function EditPost(){
    console.log('editPost working')
    const [post , setPost] = useState(null)
    const {slug} = useParams()
    const navigate = useNavigate()

    useEffect(()=>{
        console.log('useeffect running')
        if(slug){
            console.log('slug available')
            appwriteService.getPost(slug).then((myPost)=>{
                if(myPost){
                    console.log("post: ",myPost)
                    setPost(myPost)
                }
            })
        }
        else{
            navigate('/')
        }
    },[slug, navigate])

    return !post? null : (
        <div className="py-8">
            <Container>
                <PostForm post = {post}/>
            </Container>
        </div>
    )
}