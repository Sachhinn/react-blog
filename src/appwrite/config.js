import config from "../config/config";
import { Client , ID , Databases , Storage , Query, TablesDB} from 'appwrite'

export class Service{

    client = new Client();
    databases;
    buckets;

    constructor(){
        this.client
            .setEndpoint(config.appwriteUrl)
            .setProject(config.appwriteProjectId)

        this.databases = new TablesDB(this.client);
        this.buckets = new Storage(this.client);

    }

    async createPost({title , slug , content , featuredImage , status , userId}){
        try {
            return this.databases.createRow({
                 databaseId:config.appwriteDatabaseId,
                 tableId:config.appwriteTableId,
                 rowId: slug,
                 data:{title , content ,featuredImage ,status , userId}
            })
        } catch (error) {
            console.log("AppWrite Error: CreatePost Error: ",error)
        }
    }
    async updatePost(slug ,{title , content , featuredImage , status}){
        try {
            return this.databases.updateRow({
                databaseId:config.appwriteDatabaseId,
                tableId:config.appwriteTableId,
                rowId:slug,
                data:{title , content , featuredImage , status}
            })
        } catch (error) {
            console.log("AppWrite Error: Update Post Error: ",error)
        }
    }
    async deletePost(slug){
        try {
            await this.databases.deleteRow({
                databaseId:config.appwriteDatabaseId,
                tableId:config.appwriteTableId,
                rowId:slug
            })
            return true;
        } catch (error) {
            console.log("AppWrite Error: Delete Post Error: ",error)
            return false; 
        }
    }
    async getPost(slug){
        try {
            return this.databases.getRow({
                databaseId:config.appwriteDatabaseId,
                tableId:config.appwriteTableId,
                rowId:slug
            })
        } catch (error) {
            console.log("AppWrite Error: Get Post Error: ",error)
        }
    }
    async getPosts(queries = [ Query.equal("status" , 'active')]){
        try {
            return this.databases.listRows({
                databaseId:config.appwriteDatabaseId,
                tableId:config.appwriteTableId,
                queries
            })
        } catch (error) {
           console.log("AppWrite Error: Get Posts Error: ",error)
           return false
        }
    }
    async uploadFile(file){
        try {
            return this.buckets.createFile({
                bucketId:config.appwriteBucketId,
                fileId: ID.unique(),
                file
            })
        } catch (error) {
             console.log("AppWrite Error: Upload File Error: ",error)
           return false
        }
    }
    async deleteFile(fileId){
        try {
            await this.buckets.deleteFile({
                bucketId:config.appwriteBucketId,
                fileId
            })
            return true
        } catch (error) {
            console.log("AppWrite Error: Delete File Error: ",error)
           return false
        }
    }
    getFilePreview(fileId){
        return this.buckets.getFileView({ bucketId:config.appwriteBucketId , fileId})
    }
    
}

const service = new Service()
export default service