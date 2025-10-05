import config from "../config/config.js";
import { Client, TablesDB, Account, ID} from "appwrite"

export class AuthService {
    client = new Client();
    account;
    tablesDB;
    constructor() {
        this.client
            .setEndpoint(config.appwriteUrl)
            .setProject(config.appwriteProjectId)

        this.account = new Account(this.client)
        this.tablesDB = new TablesDB(this.client)
    }
    async createAccount({ email, password, name }) {
        try {
            const userAccount = await this.account.create({ userId: ID.unique(), email, password, name })
            if (userAccount) {
                //call another method
                return this.login({ email, password })
            } else {
                return userAccount
            }

        } catch (error) {
            throw error;
        }
    }

    async login({ email, password }) {
        try {
            return await this.account.createEmailPasswordSession({ email, password })
        } catch (error) {
            throw error
        }
    }
    
    async logout() {
        try {
            this.account.deleteSessions()
        } catch (error) {
            console.log('AppWrite Error: Logout: ', error)
        }
    }

    async getCurrentUser() {
        try {
            return await this.account.get()
        } catch (error) {
            console.log("AppWrite Error: getCurrentUser:  ", error)
        }
    }


}



const authService = new AuthService();
export default authService