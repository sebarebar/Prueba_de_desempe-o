
import { getRole } from "../utils/sessionService";

export function roleGuard(role){
    const userRole = getRole();

    if(userRole === role){
        console.log("¡Access granted!")
        return true
    }else{
        console.log("¡Access denied!")
        document.getElementById('content').innerHTML = `
            <h2>¡Access denied!</h2>
            <p>You don't have permission to access this page.</p>
        `
        return false
    }
}