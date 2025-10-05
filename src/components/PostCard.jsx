import { useEffect } from 'react'
import appwriteService from '../appwrite/config.js'
import {Link} from 'react-router-dom' 

export default function PostCard({$id, title, featuredImage}){

        const image = appwriteService.getFilePreview(featuredImage)
    return(
        <Link to={`/posts/${$id}`} >
            <div className="w-full bg-gray-100 rounded-xl p-4">
                <div className='w-full justify-center mb-4'>
                    <img className='rounded-xl' src={appwriteService.getFilePreview(featuredImage)} alt={title}/>
                </div>
                <h2 className='text-xl font-bold' >{title}</h2>
            </div>
        </Link>
    )

}